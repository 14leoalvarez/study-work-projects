//Leo Alvarez
#include <iostream>

using namespace std;

// Function to represent a linear equation f(x) = x
double line(double x)
{
	return x;
}

// Function to represent a quadratic equation f(x) = x^2
double square(double x)
{
	return x * x;
}

// Function to represent a cubic equation f(x) = x^3
double cube(double x)
{
	return x * x * x;
}

// Define a function pointer type FUNC for functions taking a double and returning a double
typedef double (*FUNC)(double);

// Function to perform numerical integration using the trapezoidal rule
double integrate(FUNC f, double a, double b)
{
	double sum = 0;

	// Loop through small intervals and apply trapezoidal rule
	for (double i = a; i <= b; i += 0.0001)
	{
		sum += f(i) * 0.0001; // Calculate the area of each trapezoid and add to the sum
	}

	return sum; // Return the total sum, which approximates the integral
}

int main()
{
	// Test the integrate function with different functions and bounds
	cout << "The integral of f(x) = x between 1 and 5 is: " << integrate(line, 1, 5) << endl;
	cout << "The integral of f(x) = x^2 between 1 and 5 is: " << integrate(square, 1, 5) << endl;
	cout << "The integral of f(x) = x^3 between 1 and 5 is: " << integrate(cube, 1, 5) << endl;

	return 0;
}
