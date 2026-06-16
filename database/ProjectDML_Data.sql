
INSERT INTO Dish VALUES
(1, 'Chicken Fried Rice', 'Chinese', 'Entree', 14.99),
(2, 'Peanut Noodles', 'Thai', 'Entree', 13.50),
(3, 'Egg Salad', 'American', 'Starter', 8.99),
(4, 'Beef Stir Fry', 'Chinese', 'Entree', 16.25),
(5, 'Shrimp Pasta', 'Italian', 'Entree', 17.99),
(6, 'Chocolate Cake', 'French', 'Dessert', 7.50);

INSERT INTO Ingredient VALUES
(1, 'Chicken Thigh', 209, 94, 82, 26, 0, FALSE, FALSE),
(2, 'Thai Rice', 130, 0, 1, 2, 28, FALSE, FALSE),
(3, 'Peanut Butter', 588, 0, 17, 25, 20, TRUE, FALSE),
(4, 'Egg', 155, 373, 124, 13, 1, FALSE, TRUE),
(5, 'Beef', 250, 90, 72, 26, 0, FALSE, FALSE),
(6, 'Shrimp', 99, 189, 111, 24, 0, FALSE, FALSE);

INSERT INTO Convert_To_Grams VALUES
('cup', 200),
('ounce', 28),
('tablespoon', 15),
('piece', 50);

INSERT INTO Supplier VALUES
(1, 'Fresh Foods Inc', '516-555-1200'),
(2, 'Island Ingredients', '516-555-1400');

INSERT INTO Driver VALUES
(1, 'John Rivera', 'Van'),
(2, 'Maria Lopez', 'Truck');

INSERT INTO Customer VALUES
(1, 'Queens Wedding Hall', 'Queens NY'),
(2, 'Long Island Events', 'Freeport NY');

INSERT INTO Deliver_Batch VALUES
('Serve2026-01', '2026-05-10', '1PM-3PM', 1),
('Serve2026-02', '2026-05-11', '4PM-6PM', 2);

INSERT INTO Dish_Ingredient VALUES
(1, 1, 2, 'piece'),
(1, 2, 1, 'cup'),
(2, 3, 2, 'tablespoon'),
(3, 4, 2, 'piece'),
(4, 5, 6, 'ounce'),
(5, 6, 5, 'ounce');

INSERT INTO Catering_Order VALUES
(1, 1, 'Serve2026-01', '2026-05-01'),
(2, 2, 'Serve2026-02', '2026-05-03');

INSERT INTO Catering_Order_Item VALUES
(1, 1, 40),
(1, 2, 25),
(2, 4, 50),
(2, 5, 35);
