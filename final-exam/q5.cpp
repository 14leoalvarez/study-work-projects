void init(int *a[][4], int rows, int cols){
    for(r=0; r<rows; ++r){
        for(c=0;c<cols;++c){
            a[r][c]=rand % 9+1; 


        }
    }
}