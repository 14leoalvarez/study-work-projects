//Leo Alvarez   
#include<iostream>
using namespace std;

bool ok(int * a, int i) 
{ 
	for (int k=0; k <i; k++) 
        if((a[k]==a[i]) || (abs(a[k]-a[i])==i-k))                        
            return false;//a conflict go back and try next row 
		return true; //this one's ok
}
int main(){ //main function 
    int a[8];
    for(int i0=0;i0<8,i0++)//dumb way
    for(int i1=0;i1<8,i0++)
    for(int i2=0;i2<8,i0++)
    for(int i3=0;i3<8,i0++)
    for(int i4=0;i4<8,i0++)
    for(int i5=0;i5<8,i0++)
    for(int i6=0;i6<8,i0++)
    for(int i7=0;i7<8,i0++)
        {a[0]=i0;
        a[1]=i1;
        a[2]=i2; 
        a[3]=i3;
        a[4]=i4;
        a[5]=i5;
        a[6]=i6; 
        a[0]=i7;
        for (int c=0; c<8;c++){ 
            ok(a[],int i);//using ok function
        cout <<a[c]<<'';

        cout << endl;
        } 
        }
}


        
        
        
        }
 





}