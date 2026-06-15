// cookies key + value
// setCookies key + value
// getCookies key
// deleteCookies

//перетвор. на рядок виду і записати його в document.cookie
function setCookie(name, value, options={}) {
    /*console.log(options)
    //функція сетит дані тільки в батьківській папці
    options.path = '/ex2_Cookies'
    let options2 = options//є силочна залежність
    let options3 = {...options};// без сил. залежності
    */
    options = {//Значення за замовчуванням
        path: '/',
        ...options
    };
    // чи є об'єктом Date?
    if (options.expires instanceof Date) {
        //перетворює дату на формат: Fri, 31 Dec 2027 23:59:59 GMT
        options.expires = options.expires.toUTCString();
    }
    //Формування основи Cookie
    let updatedCookie = encodeURIComponent(name) +
        "=" + encodeURIComponent(value);//user=Andriy
    // encodeURIComponent - Якщо є пробіли ("Іван Петренко")
    // вони перетворяться в безпечний формат:%D0%86%%BD...

    //перебераю опціі
    for (let optionKey in options) {
        //додаю назву параметра
        updatedCookie += "; " + optionKey;
        // отримую значення параметру
        let optionValue = options[optionKey];
        // перевірка що значеня не bool типу
        if (optionValue !== true) {
            updatedCookie += "=" + optionValue;
        }
    }
    //запис у браузер
    document.cookie = updatedCookie;
}

setCookie("name", "value", {
    secure: true,
    "max-age": 3600
});