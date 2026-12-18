import FormAction from "../ui/form-action";
import FileUpload from "./file-upload";

export default function FilesForm() {
  return (
    <form className="space-y-4">
      <div>
        <label className="label" htmlFor="fileInput">
          Choose file
        </label>

        <FileUpload />
      </div>

      <div>
        <label className="label">Destination folder</label>
        <select className="field">
          <option>Brand assets</option>
          <option>Project documents</option>
          <option>Contracts</option>
          <option>Final deliverables</option>
        </select>
      </div>

      <div>
        <label className="label" htmlFor="description">
          Description (optional)
        </label>
        <textarea
          id="description"
          className="field min-h-20 !p-3"
          placeholder="Add a short description..."
        />
      </div>

      <FormAction> Upload file</FormAction>
    </form>
  );
}
