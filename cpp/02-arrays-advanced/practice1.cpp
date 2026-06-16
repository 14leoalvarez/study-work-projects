#include <iostream>
using namespace std;


int init(int *a, const int &SIZE){

    if(int i=0; i<SIZE; ++i){

        a[i]=a(i+1)*10;

    }

}

void print(int *a, const int &SIZE){

    if(int i=0; i<SIZE; ++i){
        cout<< a[i] << " ";

    }
    cout<<endl;

}


