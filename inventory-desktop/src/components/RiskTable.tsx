import { RiskItem } from "../types/risk";

interface Props {
  items: RiskItem[];
  onEdit: (item: RiskItem) => void;
  onDelete: (id: number) => void;
}

export default function RiskTable({ items, onEdit, onDelete }: Props) {

  return (
    <div className="table-container">

      <table className="risk-table">

        <thead>
          <tr>
            <th>Issue Key</th>
            <th>Issue Type</th>
            <th>Priority</th>
            <th>Summary</th>
            <th>Status</th>
            <th>Description</th>
            <th>Risk Probability</th>
            <th>Risk Consequence</th>
            <th>Greatest Risk Consequence</th>
            <th>Risk Justification</th>
            <th>Risk Response Strategy</th>
            <th>Risk Response Actions</th>
            <th>Residual Risk Probability</th>
            <th>Residual Risk Consequence</th>
            <th>Residual Risk Justification</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {items.map((item) => (

            <tr key={item.issue_key}>

              <td>{item.issue_key}</td>

              <td>{item.issue_type}</td>

              <td>{item.priority}</td>

              <td>{item.summary}</td>

              <td>
                <span className="status">
                  {item.issue_status}
                </span>
              </td>

              <td>{item.issue_description}</td>

              <td>{item.risk_probability}</td>

              <td>{item.risk_consequence}</td>

              <td>{item.greatest_risk_consequence}</td>

              <td>{item.risk_justification}</td>

              <td>{item.risk_response_strategy}</td>

              <td>{item.risk_response_actions}</td>

              <td>{item.residual_risk_probability}</td>

              <td>{item.residual_risk_consequence}</td>

              <td>{item.residual_risk_justification}</td>

              <td className="actions">

                <button
                  className="edit-btn"
                  onClick={() => onEdit(item)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => onDelete(item.issue_key!)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}