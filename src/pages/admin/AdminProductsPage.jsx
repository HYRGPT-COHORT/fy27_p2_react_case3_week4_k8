import { useCallback, useEffect, useMemo, useState } from 'react';
import { AdminNav } from '../../components/admin/AdminNav';
import { ErrorState } from '../../components/common/ErrorState';
import { LoadingState } from '../../components/common/LoadingState';
import { useAdminTheme } from '../../hooks/useAdminTheme';
import {
  createProduct,
  deleteProduct,
  updateProduct,
} from '../../services/adminService';
import { getCategories } from '../../services/categoryService';
import { getProducts } from '../../services/productService';
import { formatCurrency, toNumber } from '../../utils/formatters';

function createInitialProductForm() {
  return {
    product_name: '',
    description: '',
    price: '',
    available_quantity: '',
    category_id: '',
  };
}

function getErrorMessage(error, fallbackMessage) {
  return error instanceof Error ? error.message : fallbackMessage;
}

function validateProductForm(values) {
  if (!values.product_name.trim()) {
    return 'Product name is required';
  }

  const price = Number(values.price);
  if (!Number.isFinite(price) || price <= 0) {
    return 'Price must be a number greater than 0';
  }

  const quantity = Number(values.available_quantity);
  if (!Number.isInteger(quantity) || quantity < 0) {
    return 'Quantity must be a whole number 0 or greater';
  }

  const categoryId = Number(values.category_id);
  if (!Number.isInteger(categoryId) || categoryId <= 0) {
    return 'Please select a valid category';
  }

  return '';
}

function createProductPayload(values) {
  return {
    product_name: values.product_name.trim(),
    description: values.description.trim() || null,
    price: Number(values.price),
    available_quantity: Number(values.available_quantity),
    category_id: Number(values.category_id),
  };
}

export function AdminProductsPage() {
  useAdminTheme();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionMessage, setActionMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [productForm, setProductForm] = useState(createInitialProductForm);
  const [editingProductId, setEditingProductId] = useState(null);
  const [productEdit, setProductEdit] = useState(null);

  const categoryMap = useMemo(
    () =>
      new Map(
        categories.map((category) => [
          category.categoryId,
          category.categoryName,
        ]),
      ),
    [categories],
  );

  const refreshData = useCallback(async (showLoader = true) => {
    if (showLoader) {
      setIsLoading(true);
    }

    setError('');

    try {
      const [productsResponse, categoriesResponse] = await Promise.all([
        getProducts(),
        getCategories(),
      ]);

      setProducts(Array.isArray(productsResponse) ? productsResponse : []);
      setCategories(
        Array.isArray(categoriesResponse) ? categoriesResponse : [],
      );
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Unable to load products'));
    } finally {
      if (showLoader) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void refreshData();
  }, [refreshData]);

  function handleCreateFieldChange(event) {
    const { name, value } = event.target;

    setProductForm((current) => ({
      ...current,
      [name]: value,
    }));

    setActionMessage('');
  }

  function handleEditFieldChange(event) {
    const { name, value } = event.target;

    setProductEdit((current) =>
      current
        ? {
            ...current,
            [name]: value,
          }
        : current,
    );

    setActionMessage('');
  }

  function startEditingProduct(product) {
    setEditingProductId(product.productId);
    setProductEdit({
      product_name: product.productName,
      description: product.description || '',
      price: String(product.price),
      available_quantity: String(product.availableQuantity),
      category_id: String(product.categoryId),
    });
    setActionMessage('');
  }

  function cancelEditingProduct() {
    setEditingProductId(null);
    setProductEdit(null);
  }

  async function handleCreateProduct(event) {
    event.preventDefault();

    const validationError = validateProductForm(productForm);

    if (validationError) {
      setActionMessage(validationError);
      return;
    }

    setIsSubmitting(true);
    setActionMessage('');

    try {
      await createProduct(createProductPayload(productForm));
      setProductForm(createInitialProductForm());
      setActionMessage('Product created successfully');
      await refreshData(false);
    } catch (requestError) {
      setActionMessage(
        getErrorMessage(requestError, 'Unable to create product'),
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleSaveProduct() {
    if (!editingProductId || !productEdit) {
      return;
    }

    const validationError = validateProductForm(productEdit);

    if (validationError) {
      setActionMessage(validationError);
      return;
    }

    setIsSubmitting(true);
    setActionMessage('');

    try {
      await updateProduct(
        editingProductId,
        createProductPayload(productEdit),
      );

      const updatedProductId = editingProductId;
      cancelEditingProduct();
      setActionMessage(`Product #${updatedProductId} updated`);
      await refreshData(false);
    } catch (requestError) {
      setActionMessage(
        getErrorMessage(requestError, 'Unable to update product'),
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeleteProduct(productId) {
    const confirmed = window.confirm(
      `Are you sure you want to delete product #${productId}?`,
    );

    if (!confirmed) {
      return;
    }

    setIsSubmitting(true);
    setActionMessage('');

    try {
      await deleteProduct(productId);
      setActionMessage(`Product #${productId} deleted`);
      await refreshData(false);
    } catch (requestError) {
      setActionMessage(
        getErrorMessage(requestError, 'Unable to delete product'),
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading) {
    return <LoadingState message="Loading admin products..." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={() => void refreshData()} />;
  }

  return (
    <section className="page-stack admin-page">
      <div className="card admin-hero">
        <h1>Admin Products</h1>
        <p className="muted">Create, edit, and delete products.</p>
        <AdminNav />

        {actionMessage ? (
          <p className="info-text" role="status" aria-live="polite">
            {actionMessage}
          </p>
        ) : null}
      </div>

      <section className="card">
        <h2>Create Product</h2>

        <form className="admin-form" onSubmit={handleCreateProduct}>
          <label className="sr-only" htmlFor="product-name">
            Product name
          </label>
          <input
            id="product-name"
            className="field-input"
            name="product_name"
            placeholder="Product name"
            value={productForm.product_name}
            onChange={handleCreateFieldChange}
            disabled={isSubmitting}
          />

          <label className="sr-only" htmlFor="product-description">
            Product description
          </label>
          <textarea
            id="product-description"
            className="field-input admin-form-description"
            name="description"
            placeholder="Description (optional)"
            rows={2}
            value={productForm.description}
            onChange={handleCreateFieldChange}
            disabled={isSubmitting}
          />

          <label className="sr-only" htmlFor="product-price">
            Product price
          </label>
          <input
            id="product-price"
            className="field-input"
            name="price"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Price"
            value={productForm.price}
            onChange={handleCreateFieldChange}
            disabled={isSubmitting}
          />

          <label className="sr-only" htmlFor="product-quantity">
            Available quantity
          </label>
          <input
            id="product-quantity"
            className="field-input"
            name="available_quantity"
            type="number"
            min="0"
            step="1"
            placeholder="Available quantity"
            value={productForm.available_quantity}
            onChange={handleCreateFieldChange}
            disabled={isSubmitting}
          />

          <label className="sr-only" htmlFor="product-category">
            Product category
          </label>
          <select
            id="product-category"
            className="field-select"
            name="category_id"
            value={productForm.category_id}
            onChange={handleCreateFieldChange}
            disabled={isSubmitting}
          >
            <option value="">Select category</option>
            {categories.map((category) => (
              <option
                key={category.categoryId}
                value={String(category.categoryId)}
              >
                {category.categoryName}
              </option>
            ))}
          </select>

          <button
            className="btn btn-primary"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving...' : 'Create Product'}
          </button>
        </form>
      </section>

      <section className="card">
        <h2>Product Management</h2>

        {products.length === 0 ? (
          <p className="muted">No products available.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <caption className="sr-only">
                Product management table
              </caption>

              <thead>
                <tr>
                  <th scope="col">ID</th>
                  <th scope="col">Name</th>
                  <th scope="col">Description</th>
                  <th scope="col">Category</th>
                  <th scope="col">Price</th>
                  <th scope="col">Stock</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => {
                  const isEditing =
                    editingProductId === product.productId && productEdit;

                  return (
                    <tr key={product.productId}>
                      <td>{product.productId}</td>

                      <td>
                        {isEditing ? (
                          <input
                            className="field-input"
                            name="product_name"
                            value={productEdit.product_name}
                            onChange={handleEditFieldChange}
                            disabled={isSubmitting}
                          />
                        ) : (
                          product.productName
                        )}
                      </td>

                      <td>
                        {isEditing ? (
                          <textarea
                            className="field-input"
                            name="description"
                            rows={2}
                            value={productEdit.description}
                            onChange={handleEditFieldChange}
                            disabled={isSubmitting}
                          />
                        ) : (
                          product.description || '—'
                        )}
                      </td>

                      <td>
                        {isEditing ? (
                          <select
                            className="field-select"
                            name="category_id"
                            value={productEdit.category_id}
                            onChange={handleEditFieldChange}
                            disabled={isSubmitting}
                          >
                            <option value="">Select category</option>
                            {categories.map((category) => (
                              <option
                                key={category.categoryId}
                                value={String(category.categoryId)}
                              >
                                {category.categoryName}
                              </option>
                            ))}
                          </select>
                        ) : (
                          categoryMap.get(product.categoryId) ||
                          `Category #${product.categoryId}`
                        )}
                      </td>

                      <td>
                        {isEditing ? (
                          <input
                            className="field-input"
                            name="price"
                            type="number"
                            min="0.01"
                            step="0.01"
                            value={productEdit.price}
                            onChange={handleEditFieldChange}
                            disabled={isSubmitting}
                          />
                        ) : (
                          formatCurrency(toNumber(product.price))
                        )}
                      </td>

                      <td>
                        {isEditing ? (
                          <input
                            className="field-input"
                            name="available_quantity"
                            type="number"
                            min="0"
                            step="1"
                            value={productEdit.available_quantity}
                            onChange={handleEditFieldChange}
                            disabled={isSubmitting}
                          />
                        ) : (
                          product.availableQuantity
                        )}
                      </td>

                      <td className="admin-actions">
                        {isEditing ? (
                          <>
                            <button
                              className="btn btn-secondary"
                              type="button"
                              disabled={isSubmitting}
                              onClick={() => void handleSaveProduct()}
                            >
                              Save
                            </button>

                            <button
                              className="btn btn-ghost"
                              type="button"
                              disabled={isSubmitting}
                              onClick={cancelEditingProduct}
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <button
                            className="btn btn-secondary"
                            type="button"
                            disabled={isSubmitting}
                            onClick={() => startEditingProduct(product)}
                          >
                            Edit
                          </button>
                        )}

                        <button
                          className="btn btn-ghost"
                          type="button"
                          disabled={isSubmitting}
                          onClick={() =>
                            void handleDeleteProduct(product.productId)
                          }
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </section>
  );
}
