$(function () {
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  setup();
});

function setup() {
  if (firstTimeSetup) {
    halleImage = document.getElementById("player");
    projectileImage = document.getElementById("projectile");
    cannonImage = document.getElementById("cannon");

    $(document).on("keydown", handleKeyDown);
    $(document).on("keyup", handleKeyUp);

    firstTimeSetup = false;

    // This starts the game engine loop
    setInterval(main, 1000 / frameRate);
  }

  /* 
   * LEVEL BUILDING CODE GOES BELOW HERE 
   */

  // TODO 1: Enable the Grid
  // toggleGrid();

  // TODO 2: Create Platforms (Exactly 5 platforms in a path)
  // Arguments: x, y, width, height, color
  createPlatform(0, 700, 1400, 20);            // 1. The Floor
  createPlatform(400, 560, 200, 20, "blue");   // 2. First jump
  createPlatform(750, 420, 200, 20, "purple"); // 3. Middle jump
  createPlatform(400, 280, 200, 20, "orange"); // 4. High jump
  createPlatform(850, 180, 250, 20, "red");    // 5. Final landing

  // Walls
  createWall(0, 0, 20, 750);    // Left Wall
  createWall(1380, 0, 20, 750); // Right Wall

  // TODO 3: Create Collectables (At least 3)
  createCollectable("steve", 450, 510);            // On the blue platform
  createCollectable("grace", 450, 230, 0.5, 0.7);  // Bouncing on the orange platform
  createCollectable("kennedi", 950, 130);          // On the final red platform

  // TODO 4: Create Cannons (At least 3)
  createCannon("left", 500, 2000);  // Fires across the middle
  createCannon("right", 350, 2500); // Fires across the upper platforms
  createCannon("top", 600, 3000);   // Drops from above
}