const Network = require("../models/db.js");

// Dijkstra Algorithm
function dijkstra(graph, startNode, endNode) {
  const distances = {};
  const prev = {};
  const queue = new Set();

  graph.nodes.forEach(node => {
    distances[node] = Infinity;
    queue.add(node);
  });
  distances[startNode] = 0;

  while (queue.size > 0) {
    let u = [...queue].reduce((minNode, node) =>
      distances[node] < distances[minNode] ? node : minNode
    );

    if (u === endNode) break;

    queue.delete(u);

    const neighbors = graph.links.filter(l => l.source === u || l.target === u);

    for (let link of neighbors) {
      const v = link.source === u ? link.target : link.source;
      if (!queue.has(v)) continue;

      const alt = distances[u] + 1;
      if (alt < distances[v]) {
        distances[v] = alt;
        prev[v] = u;
      }
    }
  }

  // Build path
  const path = [];
  let u = endNode;
  while (u) {
    path.unshift(u);
    u = prev[u];
  }

  return path;
}

exports.simulateTraffic = async (req, res) => {
  try {
    const { source, target, packetSize } = req.body;
    const network = await Network.findOne();

    const path = dijkstra(network, source, target);
    if (path.length < 2) return res.status(400).send("No valid path found");

    // Capacity check & utilization update
    for (let i = 0; i < path.length - 1; i++) {
      const link = network.links.find(
        l =>
          (l.source === path[i] && l.target === path[i + 1]) ||
          (l.source === path[i + 1] && l.target === path[i])
      );

      if (!link || link.utilization + packetSize > link.capacity) {
        return res.status(400).send("Packet dropped due to link congestion");
      }

      link.utilization += packetSize;
    }

    await network.save();
    res.json({ path, message: "Packet delivered", updatedNetwork: network });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
