"use client";
export function DeleteForm({ action, csrf, id, label = "Delete" }: { action: string; csrf: string; id: string; label?: string }) {
  return (
    <form
      action={action}
      method="post"
      onSubmit={(e) => {
        if (!window.confirm("Delete this permanently? This cannot be undone.")) e.preventDefault();
      }}
      style={{ display: "inline" }}
    >
      <input type="hidden" name="_csrf" value={csrf} />
      <input type="hidden" name="_id" value={id} />
      <button type="submit" className="admin-btn admin-btn--danger admin-btn--small">
        {label}
      </button>
    </form>
  );
}
