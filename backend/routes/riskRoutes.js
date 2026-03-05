const express = require("express");
const router = express.Router();
const db = require("../db");

/* CREATE */
router.post("/", (req, res) => {

  const {
    issue_type,
    priority,
    summary,
    issue_status,
    issue_description,
    risk_probability,
    risk_consequence,
    greatest_risk_consequence,
    risk_justification,
    risk_response_strategy,
    risk_response_actions,
    residual_risk_probability,
    residual_risk_consequence,
    residual_risk_justification
  } = req.body;

  const sql = `
  INSERT INTO rist_registrey
  (
    issue_type,
    priority,
    summary,
    issue_status,
    issue_description,
    risk_probability,
    risk_consequence,
    greatest_risk_consequence,
    risk_justification,
    risk_response_strategy,
    risk_response_actions,
    residual_risk_probability,
    residual_risk_consequence,
    residual_risk_justification
  )
  VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)
  `;

  db.query(
    sql,
    [
      issue_type,
      priority,
      summary,
      issue_status,
      issue_description,
      risk_probability,
      risk_consequence,
      greatest_risk_consequence,
      risk_justification,
      risk_response_strategy,
      risk_response_actions,
      residual_risk_probability,
      residual_risk_consequence,
      residual_risk_justification
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Risk Added Successfully"
      });
    }
  );

});


/* READ */

router.get("/", (req,res)=>{
  db.query("SELECT * FROM rist_registrey ORDER BY issue_key DESC",
  (err,result)=>{
    if(err) return res.status(500).send(err);
    res.json(result);
  });
});


/* UPDATE */
router.put("/:id", (req, res) => {

  const {
    issue_type,
    priority,
    summary,
    issue_status,
    issue_description,
    risk_probability,
    risk_consequence,
    greatest_risk_consequence,
    risk_justification,
    risk_response_strategy,
    risk_response_actions,
    residual_risk_probability,
    residual_risk_consequence,
    residual_risk_justification
  } = req.body;

  const sql = `
  UPDATE rist_registrey SET
  issue_type=?,
  priority=?,
  summary=?,
  issue_status=?,
  issue_description=?,
  risk_probability=?,
  risk_consequence=?,
  greatest_risk_consequence=?,
  risk_justification=?,
  risk_response_strategy=?,
  risk_response_actions=?,
  residual_risk_probability=?,
  residual_risk_consequence=?,
  residual_risk_justification=?
  WHERE issue_key=?`;

  db.query(
    sql,
    [
      issue_type,
      priority,
      summary,
      issue_status,
      issue_description,
      risk_probability,
      risk_consequence,
      greatest_risk_consequence,
      risk_justification,
      risk_response_strategy,
      risk_response_actions,
      residual_risk_probability,
      residual_risk_consequence,
      residual_risk_justification,
      req.params.id
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Risk Updated Successfully"
      });
    }
  );

});


/* DELETE */

router.delete("/:id",(req,res)=>{

db.query(
"DELETE FROM rist_registrey WHERE issue_key=?",
[req.params.id],
(err,result)=>{
  if(err) return res.status(500).send(err);
  res.json({message:"Risk Deleted"});
});

});

module.exports = router;