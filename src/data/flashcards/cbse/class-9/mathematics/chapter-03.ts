import type { FlashcardDeck } from "../../../types";
export const deck: FlashcardDeck = {
  id: "cbse-9-maths-ch3",
  title: "Coordinate Geometry",
  description: "Cartesian plane, axes, quadrants, and plotting points for CBSE Class 9.",
  board: "CBSE", classLevel: "Class 9", subject: "Mathematics",
  chapter: "Coordinate Geometry", chapterNo: 3, difficulty: "Medium",
  source: "ncert", contentStatus: "generated", estimatedMins: 15,
  createdAt: "2026-12-09", isCustom: false,
  tags: ["cbse", "class-9", "mathematics", "coordinate-geometry"],
  cards: [
    { id:"cbse-9-maths-ch3-001", front:"Who developed the Cartesian coordinate system?", back:"René Descartes, a French mathematician-philosopher.", explanation:"The system is named after the Latinised form of his name, 'Cartesius'.", topic:"History", difficulty:"Easy", type:"definition", tags:["history"] },
    { id:"cbse-9-maths-ch3-002", front:"What are the axes of the Cartesian plane?", back:"Two perpendicular lines: the horizontal x-axis and the vertical y-axis.", explanation:"They intersect at the origin O(0, 0).", topic:"Axes", difficulty:"Easy", type:"definition", tags:["axes"] },
    { id:"cbse-9-maths-ch3-003", front:"In which quadrant does the point (−3, 5) lie?", back:"Quadrant II (x negative, y positive).", explanation:"Quadrants are numbered I–IV anticlockwise starting from positive x, positive y.", topic:"Quadrants", difficulty:"Easy", type:"application", tags:["quadrants"] },
    { id:"cbse-9-maths-ch3-004", front:"What are the coordinates of the origin?", back:"(0, 0).", explanation:"The origin is the intersection of both axes.", topic:"Origin", difficulty:"Easy", type:"definition", tags:["origin"] },
    { id:"cbse-9-maths-ch3-005", front:"What is the sign pattern of coordinates in Quadrant III?", back:"Both x and y are negative (−, −).", explanation:"In Q III, the point is left of the y-axis and below the x-axis.", topic:"Quadrants", difficulty:"Easy", type:"definition", tags:["quadrants"] },
    { id:"cbse-9-maths-ch3-006", front:"Where does a point with y-coordinate 0 lie?", back:"On the x-axis.", explanation:"Any point (a, 0) lies on the x-axis regardless of a.", topic:"Axes", difficulty:"Easy", type:"conceptual", tags:["axes"] },
    { id:"cbse-9-maths-ch3-007", front:"Plot and name the point (4, −2). Which quadrant is it in?", back:"Quadrant IV (x positive, y negative). Move 4 units right and 2 units down.", explanation:"Q IV has positive x and negative y.", topic:"Plotting", difficulty:"Easy", type:"application", tags:["plotting"] },
    { id:"cbse-9-maths-ch3-008", front:"What is the abscissa of the point (7, −3)?", back:"Abscissa = 7 (the x-coordinate).", explanation:"Abscissa is the horizontal distance from the y-axis.", topic:"Terminology", difficulty:"Medium", type:"definition", tags:["abscissa"] },
    { id:"cbse-9-maths-ch3-009", front:"What is the ordinate of the point (−2, 8)?", back:"Ordinate = 8 (the y-coordinate).", explanation:"The ordinate is the vertical distance from the x-axis.", topic:"Terminology", difficulty:"Medium", type:"definition", tags:["ordinate"] },
    { id:"cbse-9-maths-ch3-010", front:"In which quadrant do both coordinates have the same positive sign?", back:"Quadrant I (+, +).", explanation:"Q I: x > 0 and y > 0.", topic:"Quadrants", difficulty:"Easy", type:"true-false", tags:["quadrants"] },
    { id:"cbse-9-maths-ch3-011", front:"The points (1,1), (2,2), (3,3) all lie on which line?", back:"The line y = x.", explanation:"When ordinate equals abscissa, the point lies on y = x, the main diagonal.", topic:"Graphs", difficulty:"Medium", type:"conceptual", tags:["graphs"] },
    { id:"cbse-9-maths-ch3-012", front:"If a point lies on the y-axis, what is its x-coordinate?", back:"x = 0.", explanation:"Every point on the y-axis has the form (0, b).", topic:"Axes", difficulty:"Easy", type:"fill-blank", tags:["axes"] },
    { id:"cbse-9-maths-ch3-013", front:"What is the distance of the point (3, 4) from the origin?", back:"√(3² + 4²) = √25 = 5.", explanation:"Distance = √(x² + y²) using the Pythagorean theorem.", topic:"Distance", difficulty:"Medium", type:"formula", tags:["distance"] },
    { id:"cbse-9-maths-ch3-014", front:"Name the quadrant: x > 0 and y < 0.", back:"Quadrant IV.", explanation:"Positive x (right of y-axis), negative y (below x-axis) → Q IV.", topic:"Quadrants", difficulty:"Easy", type:"definition", tags:["quadrants"] },
    { id:"cbse-9-maths-ch3-015", front:"If P = (a, b) and Q = (−a, b), are P and Q mirror images about the y-axis?", back:"Yes. Reflecting over the y-axis changes sign of x-coordinate only.", explanation:"Mirror image about y-axis: (a, b) → (−a, b).", topic:"Reflections", difficulty:"Medium", type:"conceptual", tags:["reflection"] },
    { id:"cbse-9-maths-ch3-016", front:"The point (0, −5) lies on which axis?", back:"The y-axis.", explanation:"Any point with x = 0 lies on the y-axis.", topic:"Axes", difficulty:"Easy", type:"application", tags:["axes"] },
    { id:"cbse-9-maths-ch3-017", front:"How many quadrants does the Cartesian plane have?", back:"Four quadrants, numbered I to IV.", explanation:"The two axes divide the plane into exactly four regions.", topic:"Quadrants", difficulty:"Easy", type:"definition", tags:["quadrants"] },
    { id:"cbse-9-maths-ch3-018", front:"Plot the triangle with vertices A(1,1), B(4,1), C(4,5). What type is it?", back:"Right-angled triangle with the right angle at B, since AB is horizontal and BC is vertical.", explanation:"AB is along y = 1 (horizontal) and BC is along x = 4 (vertical); they are perpendicular.", topic:"Plotting", difficulty:"Medium", type:"application", tags:["triangle","plotting"] },
    { id:"cbse-9-maths-ch3-019", front:"What is the sign pattern (+, −) in which quadrant?", back:"Quadrant IV.", explanation:"Positive x and negative y place the point in the fourth quadrant.", topic:"Quadrants", difficulty:"Easy", type:"fill-blank", tags:["quadrants"] },
    { id:"cbse-9-maths-ch3-020", front:"Can a point belong to two quadrants simultaneously?", back:"No. A point lies in exactly one quadrant (or on an axis if any coordinate is 0).", explanation:"The quadrants are mutually exclusive open regions of the plane.", topic:"Quadrants", difficulty:"Medium", type:"conceptual", tags:["quadrants"] },
  ]
};
export default deck;
