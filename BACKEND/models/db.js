const mongoose = require("mongoose");

const linkSchema = new mongoose.Schema({
  source: String,
  target: String,
  capacity: Number,
  utilization: { type: Number, default: 0 },
});

const NetworkSchema = new mongoose.Schema({
  nodes: [String],
  links: [linkSchema],
});

const Network = mongoose.model("Network", NetworkSchema);

module.exports = Network;
