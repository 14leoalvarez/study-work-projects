#include<iostream>
using namespace std;



int maxConsecutiveGap(int *a, int size) {
    int gap=0; 
    for(int i=0; i<size-1; ++i) {
      int temp = a[i+1] - a[i]; 
      if(gap < temp) { gap = temp;}
    } 
    return gap;
}


int main(){


cout<<endl;

int a[10]={4,12,23,6,10,15,7,8,17,20};




cout << maxConsecutiveGap(a, 10);

return 0; 

}