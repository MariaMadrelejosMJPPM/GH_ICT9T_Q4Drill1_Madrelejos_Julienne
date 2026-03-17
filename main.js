// computing electricity consumption
function compute_kilowhat() {
     let num1 = document.getElementById('num1').value;

    switch (true) {
        case (num1 >= 0 && num1 <= 100):
            window.alert('lifeline consumer. discounted electricity rates');
            break;
        case (num1 >= 101 && num1 <= 200):
            window.alert('low consumption. normal residential rate');
            break;
        case (num1 >= 201 && num1 <= 300):
            window.alert('average consumption. typical electricity usage');
            break;
        case (num1 >= 301 && num1 <= 500):
            window.alert('high consumption. higher electricity usage');
            break;
        case (num1 > 500):
            window.alert('very high consumption. heavy electricity users');
            break;
        default:
            document.getElementById('display1').innerHTML = 'Please input a non-negative number.';
            break;
    }
}