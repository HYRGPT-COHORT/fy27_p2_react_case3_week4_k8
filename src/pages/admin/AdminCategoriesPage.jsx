import { useCallback, useEffect, useState } from 'react';
import { AdminNav } from '../../components/admin/AdminNav';
import { ErrorState } from '../../components/common/ErrorState';
import { LoadingState } from '../../components/common/LoadingState';
import { useAdminTheme } from '../../hooks/useAdminTheme';
import { createCategory, updateCategory } from '../../services/adminService';
import { getCategories } from '../../services/categoryService';

function getErrorMessage(error, fallbackMessage) {
  return error instanceof Error ? error.message : fallbackMessage;
}

export function AdminCategoriesPage() {
  useAdminTheme();

  const [categories, setCategories] = useState([]);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [editingCategoryName, setEditingCategoryName] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [actionMessage, setActionMessage] = useState('');

  const refreshData = useCallback(async (showLoader = true) => {
    if (showLoader) {
      setIsLoading(true);
    }

    setError('');

    try {
      const response = await getCategories();
      setCategories(Array.isArray(response) ? response : []);
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Unable to load categories'));
    } finally {
      if (showLoader) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void refreshData();
  }, [refreshData]);

  function handleNewCategoryChange(event) {
    setNewCategoryName(event.target.value);
    setActionMessage('');
  }

  function startEditingCategory(category) {
    setEditingCategoryId(category.categoryId);
    setEditingCategoryName(category.categoryName);
    setActionMessage('');
  }

  function cancelEditingCategory() {
    setEditingCategoryId(null);
    setEditingCategoryName('');
  }

  async function handleCreateCategory(event) {
    event.preventDefault();

    const categoryName = newCategoryName.trim();

    if (!categoryName) {
      setActionMessage('Category name is required');
      return;
    }

    setIsSubmitting(true);
    setActionMessage('');

    try {
      await createCategory({ category_name: categoryName });
      setNewCategoryName('');
      setActionMessage('Category created successfully');
      await refreshData(false);
    } catch (requestError) {
      setActionMessage(
        getErrorMessage(requestError, 'Unable to create category'),
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleUpdateCategory() {
    const categoryName = editingCategoryName.trim();

    if (!editingCategoryId) {
      return;
    }

    if (!categoryName) {
      setActionMessage('Category name is required');
      return;
    }

    setIsSubmitting(true);
    setActionMessage('');

    try {
      await updateCategory(editingCategoryId, {
        category_name: categoryName,
      });

      cancelEditingCategory();
      setActionMessage('Category updated successfully');
      await refreshData(false);
    } catch (requestError) {
      setActionMessage(
        getErrorMessage(requestError, 'Unable to update category'),
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading) {
    return <LoadingState message="Loading admin categories..." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={() => void refreshData()} />;
  }

  return (
    <section className="page-stack admin-page">
      <div className="card admin-hero">
        <h1>Admin Categories</h1>
        <p className="muted">Create and update product categories.</p>
        <AdminNav />

        {actionMessage ? (
          <p className="info-text" role="status" aria-live="polite">
            {actionMessage}
          </p>
        ) : null}
      </div>

      <section className="card">
        <h2>Create Category</h2>

        <form className="admin-inline-form" onSubmit={handleCreateCategory}>
          <label className="sr-only" htmlFor="new-category-name">
            New category name
          </label>

          <input
            id="new-category-name"
            className="field-input"
            placeholder="New category name"
            value={newCategoryName}
            onChange={handleNewCategoryChange}
            disabled={isSubmitting}
          />

          <button
            className="btn btn-primary"
            type="submit"
            disabled={!newCategoryName.trim() || isSubmitting}
          >
            {isSubmitting ? 'Saving...' : 'Create Category'}
          </button>
        </form>
      </section>

      <section className="card">
        <h2>Category Management</h2>

        {categories.length === 0 ? (
          <p className="muted">No categories available.</p>
        ) : (
          <div className="admin-category-list">
            {categories.map((category) => {
              const isEditing = editingCategoryId === category.categoryId;

              return (
                <div className="admin-category-row" key={category.categoryId}>
                  <span className="category-id-tag">#{category.categoryId}</span>

                  {isEditing ? (
                    <>
                      <label
                        className="sr-only"
                        htmlFor={`category-${category.categoryId}`}
                      >
                        Category name
                      </label>

                      <input
                        id={`category-${category.categoryId}`}
                        className="field-input"
                        value={editingCategoryName}
                        onChange={(event) =>
                          setEditingCategoryName(event.target.value)
                        }
                        disabled={isSubmitting}
                      />

                      <div className="admin-actions">
                        <button
                          className="btn btn-secondary"
                          type="button"
                          disabled={isSubmitting}
                          onClick={() => void handleUpdateCategory()}
                        >
                          Save
                        </button>

                        <button
                          className="btn btn-ghost"
                          type="button"
                          disabled={isSubmitting}
                          onClick={cancelEditingCategory}
                        >
                          Cancel
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <span>{category.categoryName}</span>

                      <button
                        className="btn btn-secondary"
                        type="button"
                        disabled={isSubmitting}
                        onClick={() => startEditingCategory(category)}
                      >
                        Edit
                      </button>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </section>
  );
}
