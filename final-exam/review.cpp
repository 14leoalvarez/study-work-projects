#include <iostream>
#include <time.h>
using namespace std;

/* 1D ARRRAY FUNCTIONS ***********************************************************************/
// print a 1d array
void print(int *a, int size) {
  for(int i=0; i<size; ++i) {
    cout << a[i] << " ";
  }
  cout << endl;
}
// Return the first even value in the array.
int getFirstEven(int *a, int size) {
  for(int i=0; i<size; ++i) {
      if(a[i] % 2 == 0) {
        return a[i];
      }
  }
  return -1;
}
// Return the largest differential between any two values in an integer array of ascending values.
int maxGap(int *a, int size) {
  int min= a[0], max = a[0], gap = 0;
  for(int i=1; i<size; ++i) {
    if(a[i] < min) { min = a[i]; }
    if(a[i] > max ) { max = a[i]; }
  }
  return max-min;
}
// Return the largest differential between two consecutive values in an integer array of ascending values.
int maxConsecutiveGap(int *a, int size) {
    int gap=0; 
    for(int i=0; i<size-1; ++i) {
      int temp = a[i+1] - a[i];
      if(gap < temp) { gap = temp;}
    }
    return gap;
}


/* 2D ARRRAY FUNCTIONS ***********************************************************************/

// initialize a 2d array with random 2 digit values
void init(int b[][4], int rows, int cols) {
  for(int i=0; i<rows; ++i) {
    for(int j=0; j<cols; ++j) {
      b[i][j] = rand() % 9 + 1;
    }
  }
}
// copy the contents of a 3x3 two dimensional array into an one dimensional array of size 9
void copy(int *a, int b[][4], int rows, int cols) {
  int index = 0;
  for(int i=0; i<rows; ++i) {
    for(int j=0; j<cols; ++j) {
      a[index++] = b[i][j];
    }
  } 
}
// print a 2d array
void print(int b[][4], int rows, int cols) {
  for(int i=0; i<rows; ++i) {
    for(int j=0; j<cols; ++j) {
      cout << b[i][j] << " ";
    }
    cout << endl;
  }
}
// Return the row with the largest sum of values.
int largestRow(int b[][4], int rows, int cols) {
  int maxSum=0, maxRow=0;
  for(int i=0; i<rows; ++i) {
    int sum=0;
    for(int j=0; j<cols; ++j) {
      sum += b[i][j];
    }
    if(sum > maxSum) { 
      maxSum = sum; 
      maxRow = i;
    }
  }
  return maxRow; 
}
// Return the column with the largest sum of values.
int largestCol(int b[][4], int rows, int cols) {
  int max=0, maxCol=0;
  for(int i=0; i<cols; ++i) {
    int sum=0;
    for(int j=0; j<rows; ++j) {
      sum += b[j][i];
    }
    if(sum > max) { 
      max = sum; 
      maxCol = i;
    }
  }
  return maxCol; 
}



/* RECURSIVE FUNCTIONS ***********************************************************************/

// Recursively compute n to the e power
//
// f(2,3)
//  f(2, 2)
//   f(2, 1) return 2
//  f(2, 2) return 2 * 2
// f(2, 3) return 4 * 2
int power(int n, int e) {
  if(e == 1) {
    return n;
  }
  return power(n, e-1) * n;
}

// Recursively sum all values in an array.
//
// a[] = {5, 2, 4}
// f(a, 3)
//   f(a, 2)
//     f(a, 1) return 5
//   f(a, 2) return 5 + 2
// f(a, 3) return 7 + 4
int sumArray(int *a, int s) {
  if(s == 1) {
    return a[s-1];
  }
  return sumArray(a, s-1) + a[s-1];
}

// Recursively sum all even digits of n.
// f(4)
//   f(3)
//     f(2)
//       f(1) return 1
//     f(2) return 1
//   f(3) return 1 + 3
// f(4) return 4
int sumOdds(int n) {
  if(n==1) { return 1; }
  if(n%2!=0) { 
    return sumOdds(n-1) + n; 
  } else {
    return sumOdds(n-1);
  }
}

int main() {

    srand(time(NULL));

    // 1d array functions
    const int SIZE = 5;
    int a[SIZE] = {1, 2, 4, 7, 9};
    print(a, SIZE);
    cout << getFirstEven(a, SIZE) << "\n";
    cout << maxGap(a, SIZE) << "\n";
    cout << maxConsecutiveGap(a, SIZE) << "\n\n";

    // 2d array functions
    const int ROWS = 3, COLS = 4;
    int b[ROWS][COLS];
    init(b, ROWS, COLS);
    print(b, ROWS, COLS);
    cout << "MaxRow: " << largestRow(b, ROWS, COLS) << "\n";
    cout << "MaxCol: " << largestCol(b, ROWS, COLS) << "\n\n";   
    int c[12];
    int d[3][4];
    init(d, 3, 4);
    copy(c, d, 3, 4);
    print(d, 3, 4);
    cout << "Copy: ";
    print(c, 16);
    cout << "\n\n";

    // recursive functions
    cout << power(2, 3) << "\n";
    cout << sumArray(a, SIZE) << "\n";
    cout << sumOdds(10) << "\n\n";
}