import { useState, FormEvent } from "react";

interface Props {
  onAdd: (url: string) => Promise<void>;
}

function AddItemForm({ onAdd }: Props) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    setError("");
    try {
      await onAdd(url.trim());
      setUrl("");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to add item";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="add-item-form" onSubmit={handleSubmit}>
      <div className="input-row">
        <input
          type="url"
          placeholder="Paste a product URL..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          disabled={loading}
          required
        />
        <button type="submit" disabled={loading || !url.trim()}>
          {loading ? (
            <span className="spinner" aria-label="Loading" />
          ) : (
            "Add"
          )}
        </button>
      </div>
      {error && <p className="form-error">{error}</p>}
    </form>
  );
}

export default AddItemForm;
