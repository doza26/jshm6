// Массивы - нужны для хранения каких либо данных
//     //console.log(i); - отдает все ячейки массива
//     //console.log(numbers[i]);  - отдает все элементы внутри массива

// let array = [100,'hello',true,'hi']

// console.log(array.at(-1));


// let numbers = [10,20,30,40,50,100]
// let sum = 0

// for(let i = 0; i < numbers.length;i++) {

//     sum += numbers[i]
// }
// console.log(sum);


// let tools = ['html', 'css','git', 'js']


// for(let i = 0; i < tools.length;i++) {
//    tools[i] == 'git' ? tools.splice(0,3) : ''
// }

// tools.push('react')
// tools.unshift('ts')
// tools.pop()
// tools.shift()

// console.log(tools);

// splice(x,y) - метод массивов который указывает с какой ячейки начать делать удаление и сколько элементов нужно удалить
// push() -  метод массива который добавляет  в конец массива
// unshift() -  метод массива который добавляет  в начало массива
// pop() -  метод массива который Удаляет последний элемент массива
// shift() -  метод массива который Удаляет первый элемент массива



// let array = []

// for(let i = 0; i < Infinity;i++) {
//     let text = prompt('Введите команду')
//     if(text == 'stop') {
//         break
//     }else if(text.length > 0) {
//         array.push(text)
//     }else {
//         alert('Вы ввели пустоту')
//     }
//     console.log(array);
// }


// split() - метод строк который преобразует строку в массив

// let str = 'html-css-js'

// let array = str.split('-')

// console.log(array);



    let array = [1,2,3,4,5,6,7,8,9,10,11]
    let ch = []
    let ne = []
 for(let i = 0; i <array.length ;i++) {
     if(array[i] % 2 == 0) {
          ch.push(array[i])
     }else {
         ne.push(array[i])
     }  
 } 
 console.log(ch)
 console.log (ne)








 let a = []

for (let i = 0; i < Infinity; i++) {
    let text = prompt('Введите что то')
    let command = text.split(', ')

    if (text == 'stop') {
        break
    } else if (command[0] == 'add') {
        a.push(command[1])
    } else if (command[0] == 'del') {
        for (let i = 0; i < a.length; i++) {
            a[i] == command[1] ? a.splice(i, 1) : ''
        }
    }

    console.log(a);
}