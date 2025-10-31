#include <stdio.h>

int main() {
    // Write C code here
    int n;
    scanf("%d",&n);
    int f1=0,f2=1,f3=0;
    for(int i=2;i<n;i++){
        f3=f1+f2;
        f1=f2;
        f2=f3;
    }
    printf("%d",f3);
    return 0;
}