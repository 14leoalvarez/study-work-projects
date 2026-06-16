#include <iostream>
#include <cmath>
using namespace std;

bool ok(int *q, int c) 
{
	// Men's preferences matrix
	int mp[3][3]={0,2,1,
				  0,2,1,
				  1,2,0};
	// Women's preferences matrix
	int wp[3][3]={2,1,0,
				  0,1,2,
				  2,0,1};
	
    for (int i = 0; i < c; i++) 
	{
		// Row test: If there is a queen in the same row as the current column
		if (q[c] == q[i]) 
		{
			return false; // Return false, indicating the current arrangement is not valid
		}

		// Check if the current arrangement violates men's and women's preferences
		if ((mp[i][q[c]] < mp[i][q[i]]) && (wp[q[c]][i] < wp[q[c]][c]))
		{
			return false; // Return false if the current arrangement violates preferences
		}
		
		if ((mp[c][q[i]] < mp[c][q[c]]) && (wp[q[i]][c] < wp[q[i]][i]))
		{
			return false; // Return false if the current arrangement violates preferences
		}
		
		if (q[c] == 3)
		{
			return false; // Return false if the current arrangement is out of bounds (invalid)
		}	
	}
	return true; // Return true if the current arrangement is valid
}

void print(int *q) 
{ 
	static int count = 0; // Counter for the number of solutions found
	cout << "Solution #" << ++count << ":" << endl; // Output the solution number
	for (int k = 0; k < 3; k++) 
	{
		cout << q[k] << " "; // Output the queen positions in each column
	}
	cout << endl;
	cout << "* * * * * * * *" << endl; // Output a separator line
}

void move(int* q, int i) // Recursive function to find solutions by placing queens
{ 
	if(i == 3) // If all queens are placed successfully, print the solution
	{            
		print(q);            
		return;            
	}    
	
	for(int j = 0; j < 3; j++) // Loop through rows in the current column
	{	
		q[i] = j; // Try placing a queen in row j of column i
		if(ok(q, i)) // If it's a valid placement, recursively try placing the next queen
			move(q, i + 1);
	}            
	// No valid placement in this column, return and backtrack
}

int main() 
{ 
	int q[3]; // Array to store the positions of queens, initially set to {0, 0, 0}
	q[0] = 0; // Start placing queens from the first column
	move(q, 0); // Call the move function to find and print solutions
	return 0; // Return 0 to indicate successful program execution
}
