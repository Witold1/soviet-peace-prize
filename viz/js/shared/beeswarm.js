// Shared 1D beeswarm packing for age / alive charts.

function beeswarmPlace(people, opts) {
  opts = opts || {};
  var minAge = opts.minAge == null ? 28 : opts.minAge;
  var maxAge = opts.maxAge == null ? 96 : opts.maxAge;
  var plotW = opts.plotW == null ? 860 : opts.plotW;
  var radius = opts.radius == null ? 6.5 : opts.radius;
  var padL = opts.padL == null ? 36 : opts.padL;
  var padR = opts.padR == null ? 24 : opts.padR;
  var padT = opts.padT == null ? 28 : opts.padT;
  var padB = opts.padB == null ? 36 : opts.padB;

  function xAge(age) {
    return padL + (age - minAge) / (maxAge - minAge) * plotW;
  }

  var ordered = people.slice().sort(function (a, b) {
    return a.age - b.age || sortName(a).localeCompare(sortName(b), lang);
  });
  var placed = [];
  ordered.forEach(function (person) {
    var x = xAge(person.age);
    var y = 0;
    var found = false;
    for (var mag = 0; mag < 500 && !found; mag += 1) {
      var candidates = mag === 0 ? [0] : [mag, -mag];
      for (var c = 0; c < candidates.length; c += 1) {
        var candidate = candidates[c];
        var hit = placed.some(function (other) {
          return Math.hypot(other.x - x, other.y - candidate) < radius * 2 - 0.4;
        });
        if (!hit) {
          y = candidate;
          found = true;
          break;
        }
      }
    }
    placed.push({ person: person, x: x, y: y });
  });

  var ys = placed.map(function (dot) { return dot.y; });
  var minY = Math.min.apply(null, ys);
  var maxY = Math.max.apply(null, ys);
  var swarmH = maxY - minY + radius * 2 + 8;
  var width = padL + plotW + padR;
  var height = padT + swarmH + padB;
  var axisY = padT + swarmH;

  function screenY(y) {
    return padT + (maxY + radius + 4 - y);
  }

  return {
    placed: placed,
    radius: radius,
    padL: padL,
    padR: padR,
    padT: padT,
    padB: padB,
    plotW: plotW,
    width: width,
    height: height,
    axisY: axisY,
    xAge: xAge,
    screenY: screenY
  };
}

// Age scale folded into a serpentine so the same 1D beeswarm fits the column.
// Offset is the normal to the track; it flips on the return row so the pile
// does not turn inside out at the bend.
// Pass vertical:true for a phone layout of long columns instead of wide rows.
function beeswarmWrap(people, opts) {
  opts = opts || {};
  if (opts.vertical) return beeswarmWrapVertical(people, opts);
  var minAge = opts.minAge == null ? 28 : opts.minAge;
  var maxAge = opts.maxAge == null ? 96 : opts.maxAge;
  var rows = opts.rows == null ? 3 : opts.rows;
  var radius = opts.radius == null ? 8 : opts.radius;
  var width = opts.width == null ? 760 : opts.width;
  var minDist = radius * 2 + (opts.gap == null ? 1.1 : opts.gap);
  var minDistSq = minDist * minDist;

  function pack(totalLength) {
    var nodes = people.map(function (person) {
      return {
        person: person,
        s: ((person.age - minAge) / (maxAge - minAge)) * totalLength,
        offset: 0
      };
    }).sort(function (a, b) {
      return a.s - b.s || sortName(a.person).localeCompare(sortName(b.person), lang);
    });
    var maxAbs = 0;
    for (var i = 0; i < nodes.length; i++) {
      var curr = nodes[i];
      var neighbors = [];
      for (var j = i - 1; j >= 0; j--) {
        if (curr.s - nodes[j].s > minDist) break;
        neighbors.push(nodes[j]);
      }
      var best = 0;
      if (neighbors.length) {
        for (var step = 0; step < 400; step++) {
          var sign = step % 2 === 0 ? 1 : -1;
          var candidate = sign * Math.ceil(step / 2) * (radius * 0.72);
          var collides = false;
          for (var n = 0; n < neighbors.length; n++) {
            var nb = neighbors[n];
            var ds = curr.s - nb.s;
            var dof = candidate - nb.offset;
            if (ds * ds + dof * dof < minDistSq) {
              collides = true;
              break;
            }
          }
          if (!collides) {
            best = candidate;
            break;
          }
        }
      }
      curr.offset = best;
      if (Math.abs(best) > maxAbs) maxAbs = Math.abs(best);
    }
    return { nodes: nodes, maxAbs: maxAbs };
  }

  // Space between row bands; keep enough for the U-turn, but not a wide gap.
  var gutter = opts.gutter == null ? 22 : opts.gutter;
  var rough = pack(rows * Math.max(180, width - 120));
  var bandHalf = Math.max(radius * 3.2, rough.maxAbs + radius + 5);

  function layout(nextBand, sidePad) {
    var pitch = nextBand * 2 + gutter;
    var bend = pitch / 2;
    // First pass reserves the whole band. A second pass pulls the side in
    // to the dots that were actually placed. Decade labels are hidden.
    var side = bend + (sidePad == null ? nextBand + 8 : sidePad);
    if (side < bend + radius + 4) side = bend + radius + 4;
    var straight = Math.max(180, width - side * 2);
    var arc = Math.PI * bend;
    var unit = straight + arc;
    var length = rows * straight + (rows - 1) * arc;
    return {
      bandHalf: nextBand,
      rowPitch: pitch,
      turnRadius: bend,
      padX: side,
      straightLen: straight,
      viewW: straight + side * 2,
      turnArcLen: arc,
      unitLen: unit,
      totalLen: length,
      packed: pack(length)
    };
  }

  function pointAt(g, s, offset, top) {
    var row = Math.min(rows - 1, Math.floor(Math.max(0, s) / g.unitLen));
    var rem = s - row * g.unitLen;
    var rtl = row % 2 === 1;
    var centerY = top + row * g.rowPitch;
    if (rem <= g.straightLen || row === rows - 1) {
      var along = Math.min(Math.max(0, rem), g.straightLen);
      return {
        x: rtl ? g.padX + g.straightLen - along : g.padX + along,
        y: centerY + (rtl ? -offset : offset)
      };
    }
    var arcT = (rem - g.straightLen) / g.turnArcLen;
    var angle = -Math.PI / 2 + arcT * Math.PI;
    var radial = g.turnRadius + (rtl ? offset : -offset);
    var dir = rtl ? -1 : 1;
    return {
      x: (rtl ? g.padX : g.padX + g.straightLen) + dir * Math.cos(angle) * radial,
      y: centerY + g.rowPitch / 2 + Math.sin(angle) * radial
    };
  }

  function span(g, top) {
    var minX = Infinity;
    var maxX = -Infinity;
    var minY = Infinity;
    var maxY = -Infinity;
    g.packed.nodes.forEach(function (node) {
      var p = pointAt(g, node.s, node.offset, top);
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    });
    return { minX: minX, maxX: maxX, minY: minY, maxY: maxY };
  }

  var geom = layout(bandHalf);
  var grown = Math.max(bandHalf, geom.packed.maxAbs + radius + 5);
  if (grown > bandHalf + 0.5) geom = layout(grown);
  var keep = radius + 8;
  var box = span(geom, geom.bandHalf + 8);
  var slackX = Math.min(box.minX, geom.viewW - box.maxX) - keep;
  if (slackX > 2) {
    geom = layout(geom.bandHalf, geom.padX - geom.turnRadius - slackX);
    box = span(geom, geom.bandHalf + 8);
    var clip = Math.min(box.minX, geom.viewW - box.maxX) - keep;
    if (clip < -0.5) geom = layout(geom.bandHalf, geom.padX - geom.turnRadius - clip);
  }
  bandHalf = geom.bandHalf;
  var rowPitch = geom.rowPitch;
  var turnRadius = geom.turnRadius;
  var padX = geom.padX;
  var straightLen = geom.straightLen;
  var turnArcLen = geom.turnArcLen;
  var unitLen = geom.unitLen;
  var totalLen = geom.totalLen;
  var packed = geom.packed;
  width = geom.viewW;
  var edge = 8;
  // outside() parks the 2/3 and mean labels just past the band. Keep that
  // strip; the slack trim would otherwise clip the glyphs off the viewBox.
  var labelRoom = 22;
  var padTop = bandHalf + edge + labelRoom;
  box = span(geom, padTop);
  var slackTop = box.minY - keep - labelRoom;
  var slackBottom = (padTop + (rows - 1) * rowPitch + bandHalf + edge + labelRoom) - box.maxY - keep - labelRoom;
  if (slackTop > 2) padTop -= slackTop;
  var height = padTop + (rows - 1) * rowPitch + bandHalf + edge + labelRoom - (slackBottom > 2 ? slackBottom : 0);

  function mapPoint(s, offset) {
    var row = Math.min(rows - 1, Math.floor(Math.max(0, s) / unitLen));
    var rem = s - row * unitLen;
    var rtl = row % 2 === 1;
    var centerY = padTop + row * rowPitch;
    if (rem <= straightLen || row === rows - 1) {
      var along = Math.min(Math.max(0, rem), straightLen);
      return {
        x: rtl ? padX + straightLen - along : padX + along,
        y: centerY + (rtl ? -offset : offset),
        row: row
      };
    }
    var arcT = (rem - straightLen) / turnArcLen;
    var angle = -Math.PI / 2 + arcT * Math.PI;
    var radial = turnRadius + (rtl ? offset : -offset);
    var dir = rtl ? -1 : 1;
    return {
      x: (rtl ? padX : padX + straightLen) + dir * Math.cos(angle) * radial,
      y: centerY + rowPitch / 2 + Math.sin(angle) * radial,
      row: row
    };
  }

  function sAge(age) {
    var t = (age - minAge) / (maxAge - minAge);
    if (t < 0) t = 0;
    if (t > 1) t = 1;
    return t * totalLen;
  }

  function outside(age, extra) {
    var s = sAge(age);
    var row = Math.min(rows - 1, Math.floor(s / unitLen));
    var dist = bandHalf + 15 + (extra || 0);
    var positiveIsDown = row % 2 === 0;
    var wantDown = row === rows - 1;
    if (row !== 0 && row !== rows - 1) wantDown = false;
    var off = (positiveIsDown === wantDown ? 1 : -1) * dist;
    var point = mapPoint(s, off);
    point.s = s;
    point.off = off;
    return point;
  }

  var track = "M " + padX.toFixed(1) + " " + padTop.toFixed(1);
  for (var r = 0; r < rows; r++) {
    var y = padTop + r * rowPitch;
    var rtl = r % 2 === 1;
    var endX = rtl ? padX : padX + straightLen;
    track += " L " + endX.toFixed(1) + " " + y.toFixed(1);
    if (r < rows - 1) {
      var sweep = rtl ? 0 : 1;
      track += " A " + turnRadius.toFixed(2) + " " + turnRadius.toFixed(2) + " 0 0 " + sweep + " " + endX.toFixed(1) + " " + (y + rowPitch).toFixed(1);
    }
  }

  // Decade marks sit on the track: a short cross-tick, label just outside the line.
  var ticks = [];
  for (var age = 30; age <= 90; age += 10) {
    var s = sAge(age);
    var mark = 5.5;
    var a = mapPoint(s, -mark);
    var b = mapPoint(s, mark);
    var label = outside(age, -(bandHalf + 15) + 14);
    ticks.push({
      age: age,
      x: label.x,
      y: label.y,
      x1: a.x,
      y1: a.y,
      x2: b.x,
      y2: b.y
    });
  }

  return {
    placed: packed.nodes.map(function (node) {
      var p = mapPoint(node.s, node.offset);
      return { person: node.person, x: p.x, y: p.y };
    }),
    radius: radius,
    width: width,
    height: height,
    track: track,
    ticks: ticks,
    bandHalf: bandHalf,
    padX: padX,
    mapPoint: mapPoint,
    sAge: sAge,
    outside: outside
  };
}

// Same packing as beeswarmWrap, but the track runs in tall columns (down, up, down)
// sized to the column width so a narrow screen does not keep the wide rows.
function beeswarmWrapVertical(people, opts) {
  opts = opts || {};
  var minAge = opts.minAge == null ? 28 : opts.minAge;
  var maxAge = opts.maxAge == null ? 96 : opts.maxAge;
  var cols = opts.cols == null ? 3 : opts.cols;
  var width = Math.max(220, opts.width == null ? 340 : opts.width);
  var edge = 2;
  var colPitch = (width - edge * 2) / cols;
  var turnRadius = colPitch / 2;
  var radius = opts.radius == null ? 6.5 : opts.radius;
  var maxBand = Math.max(radius + 4, turnRadius - 4);
  if (radius * 2.2 > maxBand) radius = Math.max(8.5, (maxBand - 4) / 2.2);
  var minDist = radius * 2 + (opts.gap == null ? 1.1 : opts.gap);
  var minDistSq = minDist * minDist;

  function pack(totalLength) {
    var nodes = people.map(function (person) {
      var t = (person.age - minAge) / (maxAge - minAge);
      if (t < 0) t = 0;
      if (t > 1) t = 1;
      return { person: person, s: t * totalLength, offset: 0 };
    }).sort(function (a, b) {
      return a.s - b.s || sortName(a.person).localeCompare(sortName(b.person), lang);
    });
    var maxAbs = 0;
    for (var i = 0; i < nodes.length; i++) {
      var curr = nodes[i];
      var neighbors = [];
      for (var j = i - 1; j >= 0; j--) {
        if (curr.s - nodes[j].s > minDist) break;
        neighbors.push(nodes[j]);
      }
      var best = 0;
      if (neighbors.length) {
        for (var step = 0; step < 400; step++) {
          var sign = step % 2 === 0 ? 1 : -1;
          var candidate = sign * Math.ceil(step / 2) * (radius * 0.72);
          var collides = false;
          for (var n = 0; n < neighbors.length; n++) {
            var nb = neighbors[n];
            var ds = curr.s - nb.s;
            var dof = candidate - nb.offset;
            if (ds * ds + dof * dof < minDistSq) {
              collides = true;
              break;
            }
          }
          if (!collides) {
            best = candidate;
            break;
          }
        }
      }
      curr.offset = best;
      if (Math.abs(best) > maxAbs) maxAbs = Math.abs(best);
    }
    return { nodes: nodes, maxAbs: maxAbs };
  }

  function totalFor(straight) {
    return cols * straight + (cols - 1) * Math.PI * turnRadius;
  }

  // Keep the whole serpentine inside the viewport. A longer track would
  // walk off the screen, so a tight pile shrinks the dots instead.
  var budget = opts.maxHeight == null ? width : opts.maxHeight;
  var labelPad = 10;
  var padY = turnRadius + labelPad + 6;
  var straight = Math.max(140, budget - padY * 2);
  var packed = pack(totalFor(straight));
  var guard = 0;
  while (packed.maxAbs + radius > maxBand && radius > 8.5 && guard < 8) {
    radius = Math.max(8.5, radius * 0.94);
    minDist = radius * 2 + 0.8;
    minDistSq = minDist * minDist;
    packed = pack(totalFor(straight));
    guard += 1;
  }
  padY = turnRadius + Math.min(maxBand, packed.maxAbs + radius + 4) + labelPad;
  straight = Math.max(120, budget - padY * 2);
  packed = pack(totalFor(straight));
  var arcLen = Math.PI * turnRadius;
  var unitLen = straight + arcLen;
  var totalLen = totalFor(straight);
  var height = padY + straight + padY;

  function mapPoint(s, offset) {
    var col = Math.min(cols - 1, Math.floor(Math.max(0, s) / unitLen));
    var rem = s - col * unitLen;
    var btt = col % 2 === 1;
    var centerX = edge + colPitch / 2 + col * colPitch;
    if (rem <= straight || col === cols - 1) {
      var along = Math.min(Math.max(0, rem), straight);
      return {
        x: centerX + (btt ? -offset : offset),
        y: btt ? padY + straight - along : padY + along,
        row: col
      };
    }
    var arcT = (rem - straight) / arcLen;
    var angle = -Math.PI / 2 + arcT * Math.PI;
    var radial = turnRadius + (btt ? offset : -offset);
    var dir = btt ? -1 : 1;
    return {
      x: centerX + colPitch / 2 + Math.sin(angle) * radial,
      y: (btt ? padY : padY + straight) + dir * Math.cos(angle) * radial,
      row: col
    };
  }

  function sAge(age) {
    var t = (age - minAge) / (maxAge - minAge);
    if (t < 0) t = 0;
    if (t > 1) t = 1;
    return t * totalLen;
  }

  function outside(age, extra) {
    var s = sAge(age);
    var col = Math.min(cols - 1, Math.floor(s / unitLen));
    var dist = Math.min(maxBand + 2, (bandHalf || maxBand) + (extra || 0));
    var positiveIsRight = col % 2 === 0;
    var wantRight = col === cols - 1;
    if (col !== 0 && col !== cols - 1) wantRight = false;
    var off = (positiveIsRight === wantRight ? 1 : -1) * dist;
    var point = mapPoint(s, off);
    point.s = s;
    point.off = off;
    return point;
  }

  var bandHalf = Math.min(maxBand, packed.maxAbs + radius + 4);

  var track = "M " + (edge + colPitch / 2).toFixed(1) + " " + padY.toFixed(1);
  for (var c = 0; c < cols; c++) {
    var x = edge + colPitch / 2 + c * colPitch;
    var btt = c % 2 === 1;
    var endY = btt ? padY : padY + straight;
    track += " L " + x.toFixed(1) + " " + endY.toFixed(1);
    if (c < cols - 1) {
      var sweep = btt ? 1 : 0;
      var nextX = edge + colPitch / 2 + (c + 1) * colPitch;
      var turnY = btt ? padY : padY + straight;
      track += " A " + turnRadius.toFixed(2) + " " + turnRadius.toFixed(2)
        + " 0 0 " + sweep + " " + nextX.toFixed(1) + " " + turnY.toFixed(1);
    }
  }

  var ticks = [];
  for (var age = 30; age <= 90; age += 10) {
    var sTick = sAge(age);
    var mark = 6;
    var axis = mapPoint(sTick, 0);
    var a = mapPoint(sTick, -mark);
    var b = mapPoint(sTick, mark);
    // Number sits just past the cross-tick, on the side farther from the chart center.
    var midX = width / 2;
    var midY = height / 2;
    var da = (a.x - midX) * (a.x - midX) + (a.y - midY) * (a.y - midY);
    var db = (b.x - midX) * (b.x - midX) + (b.y - midY) * (b.y - midY);
    var tip = da >= db ? a : b;
    var dx = tip.x - axis.x;
    var dy = tip.y - axis.y;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var gap = 14;
    ticks.push({
      age: age,
      x: tip.x + dx / len * gap,
      y: tip.y + dy / len * gap,
      x1: a.x,
      y1: a.y,
      x2: b.x,
      y2: b.y
    });
  }

  var reach = Math.min(maxBand, packed.maxAbs + radius);
  var contentTop = padY - turnRadius - reach;
  var contentBottom = padY + straight + turnRadius + reach;
  var crop = 4;
  var viewY = Math.max(0, contentTop - crop);
  var viewH = Math.min(height, contentBottom + crop) - viewY;

  return {
    placed: packed.nodes.map(function (node) {
      var p = mapPoint(node.s, node.offset);
      return { person: node.person, x: p.x, y: p.y };
    }),
    radius: radius,
    width: width,
    height: viewH,
    viewY: viewY,
    track: track,
    ticks: ticks,
    bandHalf: bandHalf,
    padX: edge,
    mapPoint: mapPoint,
    sAge: sAge,
    outside: outside,
    vertical: true
  };
}

function beeswarmAxis(svg, swarm) {
  var axis = svgEl("line");
  axis.setAttribute("x1", swarm.padL);
  axis.setAttribute("x2", swarm.padL + swarm.plotW);
  axis.setAttribute("y1", swarm.axisY);
  axis.setAttribute("y2", swarm.axisY);
  axis.setAttribute("class", "axis-line");
  svg.appendChild(axis);

  for (var tick = 30; tick <= 90; tick += 10) {
    var x = swarm.xAge(tick);
    var tickLine = svgEl("line");
    tickLine.setAttribute("x1", x);
    tickLine.setAttribute("x2", x);
    tickLine.setAttribute("y1", swarm.axisY);
    tickLine.setAttribute("y2", swarm.axisY + 5);
    tickLine.setAttribute("class", "axis-line");
    svg.appendChild(tickLine);
    var label = svgEl("text");
    label.setAttribute("x", x);
    label.setAttribute("y", swarm.axisY + 20);
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("class", "axis");
    label.textContent = String(tick);
    svg.appendChild(label);
  }
}
