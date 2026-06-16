#include<iostream>
using namespace std;



int maxGap(int *a, int size) {
  int min= a[0], max = a[0];
  for(int i=1; i<size; ++i) {
    if(a[i] < min) { min = a[i]; } //iterates through loops making the next number min if needed
    if(a[i] > max ) { max = a[i]; } //iterates through loops making the next number max if needed
  }
  return max-min;
}
int main(){


cout<<endl;

int a[10]={4,12,23,6,8,15,7,8,17,20};




cout << maxGap(a, 10);

return 0; 

}