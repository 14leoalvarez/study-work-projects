//Leo Alvarez
#include <iostream>
#include <stdlib.h>
#include <cmath>
using namespace std;

bool safe (int a[], int c) //checking if queen is safe
    {
    	for (int i = 0; i < c; i++) 
		{
			if (a[c] == a[i] || (c-i) == abs(a[c]-a[i])) 
			{
				//cout the abs value of (a[c]-a[i])<<endl;
				return false;
			}
			if (a[c] == 8)
			{
				return false;
			}	
		}		
		return true;
    }  
void print (int a[], int c) //printing
    {
    	for (int i = 0; i < 8; i++)
    	{
    		cout<<a[i]<<" ";
    	}	
    	cout<<endl;
    }   
int main() { //MAIN FUNCTION
	int a[8]= {0}, c = 1, counting = 1;
	a[0] = 0;   
	while(c != -1){
		if (c == 8)
		{	
			cout<<"Solution # " <<counting<< ":"<<endl; //iterating through the loop going up
			print(a, c); 
			counting++; 
			
			a[c] = 0;
			c--;
			
			if (c == -1)
			{
				//return 0;
				break;
			}
				
			if ((c == 0) && (a[c] == 7))
			{
				return 0;
			}
			a[c]++;	
	     }  
    }        
}
	if (safe(a, c))
	{
		c++;
		
		if (c == 8)
		{
			continue;
		}
	}
	else{
		if (a[c] == 8)
		{
			a[c] = 0;
			c--;
		
			if (c == -1)
			{
				//return 0;
				break;
			}
        }
    }