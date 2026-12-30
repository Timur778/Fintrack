function TransactionTableHeader() {
  return (
    <thead>
      <tr>
        <th scope="col">
          <input
            type="checkbox"
            aria-label="Select all transactions"
            disabled
          />
        </th>

        <th scope="col">Description</th>
        <th scope="col">Category</th>
        <th scope="col">Type</th>
        <th scope="col">Date</th>
        <th scope="col">Amount</th>
        <th scope="col">Actions</th>
      </tr>
    </thead>
  );
}

export default TransactionTableHeader;
