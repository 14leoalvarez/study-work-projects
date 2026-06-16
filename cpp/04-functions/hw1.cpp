int main () {
    int number;
    cout << "\nEnter an integer: ";
    cin >> number;   
    mult_table(number);
    return 0;
}

void mult_table(int n){
    for (int i=1; i <=n; ++i){ // iterate from 1 to n inclusive to print all multiples of n from 1 to n
        cout << i << " * " << n << " = " << (i*n) << endl; // compute i*n (1*n, 2*n...n*n)
    }
    cout << endl;
}