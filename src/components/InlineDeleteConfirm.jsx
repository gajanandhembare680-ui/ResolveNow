import React from 'react';
import { AlertCircle, Trash2, X } from 'lucide-react';

/**
 * In-app inline confirmation bar rendered below a card item before destructive deletion.
 */
const InlineDeleteConfirm = ({
    message = 'Do you want to delete this item?',
    confirmLabel = 'Yes, Delete',
    cancelLabel = 'Cancel',
    onConfirm,
    onCancel,
    isDeleting = false,
}) => {
    return (
        <div
            className="inline-delete-confirm"
            onClick={(e) => e.stopPropagation()}
            role="alertdialog"
            aria-label={message}
        >
            <div className="inline-delete-confirm-message">
                <AlertCircle size={17} style={{ color: '#f87171', flexShrink: 0 }} />
                <span>{message}</span>
            </div>
            <div className="inline-delete-confirm-actions">
                <button
                    type="button"
                    onClick={onCancel}
                    disabled={isDeleting}
                    className="inline-confirm-cancel-btn"
                >
                    <X size={14} />
                    <span>{cancelLabel}</span>
                </button>
                <button
                    type="button"
                    onClick={onConfirm}
                    disabled={isDeleting}
                    className="inline-confirm-delete-btn"
                >
                    <Trash2 size={14} />
                    <span>{isDeleting ? 'Deleting...' : confirmLabel}</span>
                </button>
            </div>
        </div>
    );
};

export default InlineDeleteConfirm;
