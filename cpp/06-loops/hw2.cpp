#include<iostream>
using namespace std;

int main() {
	bool isPrime = true;
  int n;
  cout<<"Enter an integer:";
  cin >> n;

  for(int i=2; i<=n-1; i++){ // print factors between 2 and n-1
    if (n%i==0) {
      isPrime = false; // once a factor is found, we know it 
      cout<< i << " is a factor of n " << endl;
    }     
  }

	if(isPrime) { // if the value of isPrime is true, print the number is prime
     cout << n << " is prime." << endl;
  }

  return 0;
}