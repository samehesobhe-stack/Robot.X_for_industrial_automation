// ===============================
// SIMPLE ROBOT ARM – GITHUB PAGES
// Simulation Only – No Errors
// ===============================

document.addEventListener("DOMContentLoaded", () => {

  /* ====== Robot Arm Logic ====== */
  class RobotArm {
    constructor() {
      this.l1 = 30;
      this.l2 = 25;
    }

    degToRad(d) {
      return d * Math.PI / 180;
    }

    calculate(j1, j2) {
      const r1 = this.degToRad(j1);
      const r2 = this.degToRad(j2);

      const x = this.l1 * Math.cos(r1) + this.l2 * Math.cos(r1 + r2);
      const y = this.l1 * Math.sin(r1) + this.l2 * Math.sin(r1 + r2);

      return {
        x: x.toFixed(1),
        y: y.toFixed(1),
        d: Math.sqrt(x * x + y * y).toFixed(1)
      };
    }
  }

  const robot = new RobotArm();

  /* ====== Elements ====== */
  const joint1 = document.getElementById("joint1");
  const joint2 = document.getElementById("joint2");
  const values = document.querySelectorAll(".slider-value");

  const armPosition = document.getElementById("armPosition");
  const lastCommand = document.getElementById("lastCommand");

  /* ====== Update UI ====== */
  function updateUI() {
    const j1 = parseInt(joint1.value);
    const j2 = parseInt(joint2.value);

    values[0].textContent = `${j1}°`;
    values[1].textContent = `${j2}°`;

    const pos = robot.calculate(j1, j2);

    armPosition.textContent = `X: ${pos.x}, Y: ${pos.y}, D: ${pos.d}`;
    lastCommand.textContent = `J1:${j1}°, J2:${j2}°`;
  }

  joint1.addEventListener("input", updateUI);
  joint2.addEventListener("input", updateUI);

  /* ====== Direction Buttons ====== */
  document.querySelectorAll("[data-command]").forEach(btn => {
    btn.addEventListener("click", () => {
      let j1 = parseInt(joint1.value);
      let j2 = parseInt(joint2.value);

      switch (btn.dataset.command) {
        case "left": j1 = Math.max(0, j1 - 10); break;
        case "right": j1 = Math.min(180, j1 + 10); break;
        case "forward": j2 = Math.min(180, j2 + 10); break;
        case "backward": j2 = Math.max(0, j2 - 10); break;
      }

      joint1.value = j1;
      joint2.value = j2;
      updateUI();
    });
  });

  /* ====== Shapes ====== */
  function drawShape(points) {
    let i = 0;
    const run = () => {
      if (i >= points.length) return;
      joint1.value = points[i].j1;
      joint2.value = points[i].j2;
      updateUI();
      i++;
      setTimeout(run, 500);
    };
    run();
  }

  document.querySelectorAll(".shape-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const shape = btn.dataset.shape;

      if (shape === "circle") {
        const pts = [];
        for (let a = 0; a <= 360; a += 30) {
          pts.push({
            j1: 90 + 30 * Math.sin(a * Math.PI / 180),
            j2: 90 + 30 * Math.cos(a * Math.PI / 180)
          });
        }
        drawShape(pts);
      }

      if (shape === "square") {
        drawShape([
          { j1: 70, j2: 70 },
          { j1: 110, j2: 70 },
          { j1: 110, j2: 110 },
          { j1: 70, j2: 110 },
          { j1: 70, j2: 70 }
        ]);
      }

      if (shape === "triangle") {
        drawShape([
          { j1: 90, j2: 60 },
          { j1: 120, j2: 90 },
          { j1: 60, j2: 90 },
          { j1: 90, j2: 60 }
        ]);
      }
    });
  });

  /* ====== Reset ====== */
  const resetBtn = document.getElementById("resetBtn");
  resetBtn.addEventListener("click", () => {
    joint1.value = 90;
    joint2.value = 90;
    updateUI();
  });

  /* Init */
  updateUI();
});
