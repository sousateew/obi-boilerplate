const { printf, scanf } = require("scanf-printf-obi");

var [ param1, param2 ] = scanf("%s %s");

printf("Hello, world!\n");
printf("Primeiros dois valores recebidos: %s, %s\n", param1, param2);