//Leo Alvarez
#include <iostream>
#include <cmath>
#include <stdlib.h>
using namespace std;


    int main( ) {
      int c = 0;
	  int a[8] = {0};
      a[0] = 1;
	  int b[8][5] = {
    	{-1},
    	{0,-1},
    	{0,1,-1},
    	{0,1,2,-1},
    	{1,2,3,-1},
    	{0,3,4,-1},
    	{3,4,5,-1},
    	{2,4,6,-1}
   		};
	
	newNum: a[c]++;
	
	    if (a[c] == 9)
	    {
		goto backtrack;
		}
		if (c == 8)
		{
			goto print;
		}
	
	//Already Used 
	
	for (int i = 0; i < c; i++)
	{
		if (a[i] == a[c])
		{
			goto newNum;
		}
	}
	
	for(int i = 0; i < 9; i ++)
	{
		while (b[c][i] != -1)
		{
			//Consecutive Numbers test
			if (abs((a[c] - a[b[c][i]])) == 1)
			{
				goto newNum;
			}
			else
			{
				i++;
			}
			
		}
		
		c++;
		goto newNum;
	}

		
	backtrack: //backtracking
		
		a[c] = 0;
		c--;
			
		goto newNum;
			
	print : 
	
		cout<<"Answer: "<<endl; //printing
		
		for (int i = 0; i < 8; i++)
	    	{
	    		cout<<a[i]<<" ";
	    	}
	    	
	   	cout<<endl;
	}
	    