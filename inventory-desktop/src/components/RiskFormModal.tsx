import { useState, useEffect } from "react";
import { addItem, updateItem } from "../services/api";
import { RiskItem } from "../types/risk";

interface Props {
  item: RiskItem | null;
  onClose: () => void;
}

export default function RiskFormModal({ item, onClose }: Props) {

  const isEdit = !!item;

  const [form, setForm] = useState<RiskItem>({
    issue_type: "RISK",
    priority: "MEDIUM",
    summary: "",
    issue_status: "Retired",
    issue_description: "",
    risk_probability: "HIGH",
    risk_consequence: "MEDIUM",
    greatest_risk_consequence: "Effects on Schedule",
    risk_justification: "",
    risk_response_strategy: "Accept",
    risk_response_actions: "",
    residual_risk_probability: "Low",
    residual_risk_consequence: "Medium",
    residual_risk_justification: "",
  });

  useEffect(() => {
    if (item) {
      setForm(item);
    }
  }, [item]);

  const handleChange = (field: keyof RiskItem, value: any) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isEdit && item?.issue_key) {
      await updateItem(item.issue_key, form);
    } else {
      await addItem(form);
    }

    onClose();
  };

  return (
    <div className="modal-overlay">

      <div className="modal">

        <h2 className="modal-title">
          {isEdit ? "Update Risk" : "Create Risk"}
        </h2>

        <form onSubmit={handleSubmit} className="form-grid">

          <div className="field">
            <label>Summary</label>
            <textarea
              value={form.summary}
              onChange={(e) => handleChange("summary", e.target.value)}
            />
          </div>

          <div className="field">
            <label>Issue Description</label>
            <textarea
              value={form.issue_description}
              onChange={(e) => handleChange("issue_description", e.target.value)}
            />
          </div>

          <div className="field">
            <label>Priority</label>
            <select
              value={form.priority}
              onChange={(e) => handleChange("priority", e.target.value)}
            >
              <option>LOW</option>
              <option>MEDIUM</option>
              <option>HIGH</option>
            </select>
          </div>

          <div className="field">
            <label>Risk Probability</label>
            <select
              value={form.risk_probability}
              onChange={(e) => handleChange("risk_probability", e.target.value)}
            >
              <option>HIGH</option>
            </select>
          </div>

          <div className="field">
            <label>Risk Consequence</label>
            <select
              value={form.risk_consequence}
              onChange={(e) => handleChange("risk_consequence", e.target.value)}
            >
              <option>HIGH</option>
              <option>MEDIUM</option>
            </select>
          </div>

          <div className="field">
            <label>Greatest Risk Consequence</label>
            <select
              value={form.greatest_risk_consequence}
              onChange={(e) =>
                handleChange("greatest_risk_consequence", e.target.value)
              }
            >
              <option>Effects on Schedule</option>
              <option>Effects on Machining process and special process</option>
              <option>Effects on Part Quality</option>
            </select>
          </div>

          <div className="field full">
            <label>Risk Justification</label>
            <textarea
              value={form.risk_justification}
              onChange={(e) => handleChange("risk_justification", e.target.value)}
            />
          </div>

          <div className="field">
            <label>Risk Response Strategy</label>
            <select
              value={form.risk_response_strategy}
              onChange={(e) =>
                handleChange("risk_response_strategy", e.target.value)
              }
            >
              <option>Accept</option>
              <option>Mitigate</option>
            </select>
          </div>

          <div className="field">
            <label>Residual Risk Probability</label>
            <select
              value={form.residual_risk_probability}
              onChange={(e) =>
                handleChange("residual_risk_probability", e.target.value)
              }
            >
              <option>Low</option>
              <option>Trivial</option>
            </select>
          </div>

          <div className="field">
            <label>Residual Risk Consequence</label>
            <select
              value={form.residual_risk_consequence}
              onChange={(e) =>
                handleChange("residual_risk_consequence", e.target.value)
              }
            >
              <option>Low</option>
              <option>Medium</option>
              <option>Trivial</option>
            </select>
          </div>

          <div className="field full">
            <label>Risk Response Actions</label>
            <textarea
              value={form.risk_response_actions}
              onChange={(e) =>
                handleChange("risk_response_actions", e.target.value)
              }
            />
          </div>

          <div className="field full">
            <label>Residual Risk Justification</label>
            <textarea
              value={form.residual_risk_justification}
              onChange={(e) =>
                handleChange("residual_risk_justification", e.target.value)
              }
            />
          </div>

          <div className="form-actions">
            <button className="save-btn">
              {isEdit ? "Update" : "Save"}
            </button>

            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}