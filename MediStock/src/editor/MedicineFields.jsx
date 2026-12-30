import React from "react";
import Field from "../ui/Field.jsx";
import Quantity from "../ui/Quantity.jsx";
import MedicinePicker from "../picker/MedicinePicker.jsx";
import useMedicineFields from "./useMedicineFields.js";
import SupplierSelect from "./SupplierSelect.jsx";
import CategorySelect from "./CategorySelect.jsx";

export default function MedicineFields({ item, medicines, suppliers }) {
  const {
    suggestions, fillDetails, copied, stock, setStock, category, setCategory,
    price, setPrice, limit, setLimit, supplier, setSupplier,
  } = useMedicineFields(item, medicines);

  return (
    <>
      <MedicinePicker initial={item} options={suggestions}
        onPick={fillDetails} onType={() => { if (copied) fillDetails(null); }} />
      {copied && <small className="copied" role="status">Check the price, reorder level and supplier copied from your last batch.</small>}
      <div className="formgrid">
        <CategorySelect category={category} setCategory={setCategory} />
        <Field label="Batch number" field="batch" value={item?.batch} placeholder="From pack" maxLength="24" />
        <label>
          Unit price (₹)
          <input name="price" type="number" min="0.01" step="0.01" max="9999999"
            required placeholder="0.00" value={price} onChange={e => setPrice(e.target.value)} />
        </label>
        <Field label="Expiry date" field="expiry" type="date" value={item?.expiry} max="9999-12-31" />
        <Quantity label="Stock (units)" field="stock" value={stock} change={setStock} choices={[10, 50, 100]} />
        <Quantity label="Reorder level" field="limit" value={limit} change={setLimit} choices={[5, 10, 20]} />
      </div>
      <SupplierSelect supplier={supplier} setSupplier={setSupplier} suppliers={suppliers} />
    </>
  );
}
