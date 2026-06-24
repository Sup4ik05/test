/*document.write("JS hi!"); -- вывод текста сразу после </.script>
console.log("JS hi!2"); -- вывод текста в консоли
console.info("JS hi!2");
console.warn("вывести объект как предупреждение ради доп инфы");
console.error("вывести объект как ошибку ради доп инфы");*/

const number = 5; //константу нужно определять в этой же строке и нельзя переопределить после

let num; //переменную можно определять в любой строке и переопределять после
num = 6; //переменная может быть числом, строкой(любые символы слова и т.д)(обязательно в ковычках '' ""), и true либо false
console.log("Переменная: " + number + " " + num);

num = 10; //поменял значение переменной num, а некст строкой вывел её новое значение в консоль
console.log(num);

console.log("Сложение:" + (number + num));

num++; //прибавить к переменной num единицу
console.log(num);
num--; //отнять от переменной num единицу
console.log(num);

let str1 = Number("2"); //Number позволяет приндительно перевести строку в число
let str2 = 3;
console.log("Результат" + (str1 + str2));

console.log("Math: " + Math.PI); //Math позволяет вывести почти любые математические функции(синус, косинут, число пи и т.д)

num=false;
if(number == 3 || num) { // ||- это или, && - это и; записть num равна num == true, а запись !num равна num == false 
    console.log("OK");
} else if(!num) {
  console.log("False!");
}  else {
  console.log("Else!");
};

switch(str2) { //Нужно для проверки переменной на конкретное значение либо строку
    case 1:
        console.log("Значение - 1");
        break;
    case 2:
        console.log("Значение - 2");
        break;
    case 3:
        console.log("Значение - 3");
        break;
    case 4:
        console.log("Значение - 4");
        break;
    default:
        console.log("Значение больше 4 или является строкой");
};

let mass = [3, 8, false, 4, 7, "world", 5]; //в массиве нумерация начинается с 0
console.log((mass[0] + mass[4]) + " " + mass[5]);

let matrix = [[4, true, 1,], [false, "qwerty", true], [1, 2, 3, 4, 5, 6, 7, 8, 9]]; //Массивы в массиве
console.log(matrix[1][1] + matrix[0][0] + matrix[2][1]);

for(let i = 0; i < mass.length; i++) { //Цикл для вывода всех переменных из массива
    mass[i] += 2; // К каждой переменной массива прибаляется 2
    console.log(mass[i]);
}

let j = 0
while(j <= 10) {
    if(j > 4) {
        console.log("Стоп!")
        break; //полная остановка цикла, continue - пропуск одной итерации цикла 
    }
    console.log(j);
    j++;
}

let x = 666;
do { // В отличии от while это цикл выполнится как минимум один раз перед тем как проверить условие
    console.log(x);
} while(x == 5);