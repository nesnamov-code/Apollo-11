export default function Lesson06() {
    //! typescript

    // * string

    let username: string = '10';
    username = 'Daria';

    console.log(username);

    // * number

    let number: number = 42;
    number = 4.233;

    console.log(number);

    // * boolean

    let isAdmin: boolean = true;
    isAdmin = 10 < 2; // это false

    console.log(isAdmin);

    // * null | undefined

    const nothing: undefined = undefined;
    let empty: null = null;

    console.log(nothing, empty);

    // * union type (объединение типов)

    let value: string | number = 42;
    value = '32';

    console.log(value);

    // * type literals (литеральные типы)

    let userRole:'ADMIN' | 'CLIENT' | 'GUEST';
    userRole = 'ADMIN';

    console.log(userRole);

    // ? оператор typeof из JavaScript покажет в ответ JS тип, а не тип TS - будьте осторожны
    // console.log('type: ', typeof userRole);


    // * Arrays

    const colors:string[] = ['red', 'green', 'blue'];
    colors.push('cian');

    console.log(colors);

    // * typel (кортеж)
    //если не использовать ключевле  слово readonly мы тогда не ограничеваем этот массив от добавления новых элементов

    let person: [string, number] = ['Jon', 35];
    person.push('Jonson');

    console.log(person);

    let planet:readonly[string, boolean] = ['Earth', true];
    // planet.push(1000) такая операцмя вызовет ошибку

    console.log(planet);

    // * function
    // в функции обязательной является типизация параметров
    // типизация возращенных значений может быть явной так и не явной

    // * пример 1
    function sum(a:number, b:number) {
        return a + b
    }

    console.log(sum(44, 56));

    // * пример 2
    function makeString(a:number, b:number):string {
        return 'Сумма: ' + (a + b)
    }

    console.log(makeString(30, 25));

    // * пример 3
    const showMessage = (message: string | number):void => {
        console.log('your message: ' + message);
    }

    showMessage('😎');
    showMessage(33);

    // * any
    // тип данных, который позволяет прописывать любые типы
    // не рекомендуется мспользовать или а крайних случаях

    let someValue:any = 'whatever you want';
    someValue = 10;
    someValue = undefined;

    // ! ts-ignore - для одной строки | ts-nocheck- для всего файла
    // так можно отключить типизацию для одной строчки
    // но лучше так не делать по возможности

    //@ts-ignore
    colors.push(42);
    console.log(colors);

    return(
        <div>
        <h1>TypeScript syntax pt1 💁‍♂️</h1>
        <p>Самое интересное на этом уроке происходит в теле функции и в командной строке</p>
        </div>
    );
}

