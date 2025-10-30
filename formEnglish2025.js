 //set the date input to today
    document.addEventListener("DOMContentLoaded", function () {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        const localDate = `${year}-${month}-${day}`;
        document.getElementById('birthday').setAttribute('max', localDate);
        document.getElementById('date').setAttribute('min', localDate);
        
        document.getElementById('name').value = localDate;
        document.getElementById('message').value = document.getElementById("date").outerHTML;
    });

$(document).ready(function () {

   
    //set the select box from the url
    setLessonTypeByURL();

    function setLessonTypeByURL() {

        abilityDivDisplay(false);
        //get the value of the type from the url
        const urlParamslessonType = new URLSearchParams(window.location.search).get('lessonType');



        const radioButtons = document.querySelectorAll('input[name="Type"]');
        const lessonTypeSelect = document.getElementById('lessonTypeSelect');


        if (urlParamslessonType === 'private') {
            abilityDivDisplay(true);
            //default private lesson is ski
            changeLessonTypeSelect('Ski');

            radioButtons.forEach(radio => {
                if (radio.value === 'Ski') {
                    radio.checked = true;

                }
            });
            lessonTypeSelect.value = 'Private lessons';
            changeLessonTimeSelect('Private lessons');

        } else if (urlParamslessonType === 'groupKids') {
            abilityDivDisplay(true);
            changeLessonTypeSelect('Ski');

            radioButtons.forEach(radio => {
                if (radio.value === 'Ski') {
                    radio.checked = true;
                }
            });
            lessonTypeSelect.value = 'Group ski Lessons for Children';
            changeLessonTimeSelect('Group ski Lessons for Children');


        } else if (urlParamslessonType === 'piste') {
            changeLessonTypeSelect('Other');

            radioButtons.forEach(radio => {
                if (radio.value === 'Other') {
                    radio.checked = true;
                }
            });
            lessonTypeSelect.value = 'On piste Guided tours of Akakura';
            changeLessonTimeSelect('On piste Guided tours of Akakura');
        } else if (urlParamslessonType === 'snowShoe') {
            changeLessonTypeSelect('Other');

            radioButtons.forEach(radio => {
                if (radio.value === 'Other') {
                    radio.checked = true;
                }
            });
            lessonTypeSelect.value = 'Snowshoe tours';
            changeLessonTimeSelect('Snowshoe tours');
        } else if (urlParamslessonType === 'test') {
            changeLessonTypeSelect('Other');

            radioButtons.forEach(radio => {
                if (radio.value === 'Other') {
                    radio.checked = true;
                }
            });
            lessonTypeSelect.value = 'Ski Tests';
            changeLessonTimeSelect('Ski Tests');
        }
    }


    $('#typeFieldset input').change(function () {

        if ($('input[name="Type"]:checked').val() !== 'Other') {
            abilityDivDisplay(true);
        } else {
            abilityDivDisplay(false);

        }
        changeLessonTypeSelect($('input[name="Type"]:checked').val());


    });
    function abilityDivDisplay(value) {

        var abilityLevelsDiv = document.getElementById('abilityLevelsDiv');

        $('#abilitySelect').val('blank');

        if (value) {

            abilityLevelsDiv.style.display = "block";



        } else {
            abilityLevelsDiv.style.display = "none";
        }
    }



    function changeLessonTypeSelect(value) {
        const lessonTypeSelect = document.getElementById('lessonTypeSelect');
        const options = lessonTypeSelect.options;

        lessonTypeSelect.selectedIndex = -1; // Reset selected index to -1
        for (let i = 0; i < options.length; i++) {
            options[i].style.display = 'none'; // Hide all options by default
            changeLessonTimeSelect();//reset lesson time select 
        }





        //show the Lesson Type options By Type
        if (value === 'Ski') {
            for (let i = 0; i < options.length; i++) {

                if (options[i].value !== 'Private lessons' && options[i].value !== 'Group ski Lessons for Children') {

                    options[i].style.display = 'none';
                } else {
                    options[i].style.display = 'block';
                }
            }
        } else if (value === 'Snowboard') {
            for (let i = 0; i < options.length; i++) {

                if (options[i].value !== 'Private lessons') {

                    options[i].style.display = 'none';
                } else {
                    options[i].style.display = 'block';
                    lessonTypeSelect.value = "Private lessons";
                    changeLessonTimeSelect(options[i].value);

                }
            }

        } else if (value === 'Other') {
            for (let i = 0; i < options.length; i++) {

                if (options[i].value !== 'On piste Guided tours of Akakura'
                    && options[i].value !== 'Back-Country Tours'
                    && options[i].value !== 'Snowshoe tours'
                    && options[i].value !== 'Ski Tests'
                    && options[i].value !== 'others'


                ) {

                    options[i].style.display = 'none';
                } else {
                    options[i].style.display = 'block';
                }
            }
        }

    }

    //if Lesson Type Change Lesson Time Select will change
    $('#lessonTypeSelect').change(function () {

        changeLessonTimeSelect($('#lessonTypeSelect option:checked').val());


    });

    //Change Lesson Time Select By Lesson Type
    function changeLessonTimeSelect(value) {

        const lessonTimeSelect = document.getElementById('lessonTimeSelect');
        const options = lessonTimeSelect.options;
        // Hide all options by default
        for (let i = 0; i < options.length; i++) {
            options[i].style.display = 'none';
        }
        lessonTimeSelect.selectedIndex = -1;// Reset selected index to -1
        const numberOfAdult = document.getElementById('numberOfPersonsAdult');
        numberOfAdult.disabled = false; // Enable the number of adults field
        numberOfAdult.value = "0";
        if (value === 'Private lessons') {
            for (let i = 0; i < options.length; i++) {

                if (
                    options[i].value !== 'Full day 5h(private)'
                    && options[i].value !== 'Morning 2.5h(private)'
                    && options[i].value !== 'Morning 3.5h(private)'
                    && options[i].value !== 'Afternoon2.5h(private)'
                    && options[i].value !== 'Early Bird (75min)'
                ) {

                    options[i].style.display = 'none';
                } else {
                    options[i].style.display = 'block';
                }
            }


        } else if (value === 'Group ski Lessons for Children') {
            //remove the number of adults field

            numberOfAdult.disabled = true;
            for (let i = 0; i < options.length; i++) {

                if (
                    options[i].value !== 'Group Children Ski (am2h)'
                    && options[i].value !== 'Full day Group Children (Fullday4h)') {

                    options[i].style.display = 'none';
                } else {
                    options[i].style.display = 'block';
                }
            }
        } else if (value === 'On piste Guided tours of Akakura'
            || value === 'Snowshoe tours') {


            for (let i = 0; i < options.length; i++) {

                if (
                    options[i].value !== 'Morning'
                    && options[i].value !== 'Afternoon'
                    && options[i].value !== 'Full day'
                ) {

                    options[i].style.display = 'none';
                } else {
                    options[i].style.display = 'block';
                }
            }
        } else if (
            value === 'Back-Country Tours'
            || value === 'Ski Tests'
            || value === 'others') {
            for (let i = 0; i < options.length; i++) {

                if (
                    options[i].value !== 'Others'
                ) {

                    options[i].style.display = 'none';
                } else {
                    options[i].style.display = 'block';
                    lessonTimeSelect.value = "Others";
                }
            }
        }
    };



});

function openModal() {

    //get the participants data
    const rows = document.querySelectorAll("#participantsTable tbody tr");
    let dataArr = [];

    rows.forEach((r) => {
        const name = r.querySelector('input[type="text"]').value;
        const age = r.querySelector('input[type="number"]').value;
        if (name && age) {
            dataArr.push(`${name}:${age}`);
        }
    });

    const dataStr = dataArr.join(","); // 「,」で区切る
    document.getElementById("participantsData").value = dataStr;


    if ($("#feedbackForm")[0].reportValidity()) {

        let errorChecked = false;




        let numberOfChildren = Number($('#numberOfPersonsChild').val());
        let numberOfAdults = Number($('#numberOfPersonsAdult').val());


        const lessonType = $('#lessonTypeSelect').val();

        // if (
        //     (lessonType === 'On piste Guided tours of Akakura'
        //         || lessonType === 'Snowshoe tours'
        //         || lessonType === 'Back-Country Tours')
        //     &&
        //     numberOfChildren + numberOfAdults < 2) {

        //     errorChecked = true;
        //     document.getElementById('min2PersonsError').style.display = 'block';
        // } else {
        //     document.getElementById('min2PersonsError').style.display = 'none';
        // }

        if (!errorChecked
            &&
            numberOfChildren + numberOfAdults === 0) {
            errorChecked = true;
            document.getElementById('numberOfPersonsError').style.display = 'block';
        } else {
            document.getElementById('numberOfPersonsError').style.display = 'none';
        }



        if (errorChecked) {
            //end the function

        } else {

            setModalInfo();
            $('#myModal').modal("show");
        }


    }



}

//set the modal info
function setModalInfo() {

    let futherPriceCheck = false;

    //SET name
    $('#ddName').text($('#name').val());
    //SET email
    $('#ddEmail').text($('#email').val());

    //SET lesson
    const lessonTypeValue = $('#lessonTypeSelect').val()
    if (lessonTypeValue === 'Private lessons') {
        $('#ddLesson').text($('input[name="Type"]:checked').val() + " " + lessonTypeValue);

    } else {

        $('#ddLesson').text(lessonTypeValue);
    }


    //SET lesson date and time
    const lessonTime = $('#lessonTimeSelect').val();
    let lessonTimeText = lessonTime;
    if (lessonTime === 'Others') {
        lessonTimeText = "";
    } else {
        lessonTimeText = " *" + lessonTimeText
    }

    const date = new Date($('#date').val());
    const dateDuration = Number($('select[name="Duration of course:"]').val());
    const dateDurationAdd = dateDuration - 1;
    if (dateDurationAdd > 0) {

        const endDate = new Date(date);
        endDate.setDate(date.getDate() + dateDurationAdd);

        $('#ddTime').text(date.toISOString().split('T')[0] + ' - ' + endDate.toISOString().split('T')[0] + lessonTimeText);
    } else {
        $('#ddTime').text(date.toISOString().split('T')[0] + lessonTimeText);
    }

    //SET price
    const personCount = Number($('select[name="Number of Persons Adult"]').val()) + Number($('select[name="Number of Persons Child"]').val());
    let price = 0;
    let totalPrice = 0;



    if (dateDuration === 0 && isNaN(personCount)) {
        futherPriceCheck = true;
        $('#ddPrice').text("Please write down how many days and persons would you like for the lesson at message box, we will calculate the price for you.");

    } else if (dateDuration === 0) {
        futherPriceCheck = true;
        $('#ddPrice').text("Please write down how many days would you like for the lesson at message box, we will calculate the price for you.");

    } else if (isNaN(personCount)) {
        futherPriceCheck = true;
        $('#ddPrice').text("Please write down how many persons would you like for the lesson at message box, we will calculate the price for you.");

    } else {

        if (lessonTypeValue === 'Private lessons') {
            // Do x
            switch (lessonTime) {
                case 'Early Bird (75min)':
                    price = 18000;
                    break;
                case 'Morning 2.5h(private)':
                    price = 30000;
                    break;
                case 'Morning 3.5h(private)':
                    price = 39000;
                    break;
                case 'Afternoon2.5h(private)':
                    price = 27000;
                    break;
                case 'Full day 5h(private)':
                    price = 55000;
                    break;
                default:
                    price = 0;
            }
            if (personCount > 3) {

                const extraPerson = personCount - 3;

                switch (lessonTime) {
                    case 'Early Bird (75min)':
                        price += extraPerson * 1500;
                        break;
                    case 'Morning 2.5h(private)':
                        price += extraPerson * 2000;
                        break;
                    case 'Morning 3.5h(private)':
                        price += extraPerson * 2200;
                        break;
                    case 'Afternoon2.5h(private)':
                        price += extraPerson * 2000;
                        break;
                    case 'Full day 5h(private)':
                        price += extraPerson * 2500;
                        break;
                    default:
                        price += 0;
                }
            }
            totalPrice = price * dateDuration;
            //set the price   
            if (dateDuration === 1) {
                $('#ddPrice').text("(" + personCount + " person) " + "￥" + price + " x " + dateDuration + "day = ￥" + totalPrice);
            } else {
                $('#ddPrice').text("(" + personCount + " person) " + "￥" + price + " x " + dateDuration + "days = ￥" + totalPrice);
            }



        } else if (lessonTypeValue === 'Group ski Lessons for Children') {

            if (lessonTime === 'Group Children Ski (am2h)') {
                if (dateDuration < 6) {
                    switch (dateDuration) {
                        case 1:
                            price = 8000;
                            break;
                        case 2:
                            price = 16000;
                            break;
                        case 3:
                            price = 24000;
                            break;
                        case 4:
                            price = 31000;
                            break;
                        case 5:
                            price = 38000;
                            break;
                        default:
                            price = 0;
                    }
                } else {
                    price = 38000 + (dateDuration - 5) * 6000;
                }

            } else if (lessonTime === 'Full day Group Children (Fullday4h)') {
                if (dateDuration < 6) {
                    switch (dateDuration) {
                        case 1:
                            price = 14000;
                            break;
                        case 2:
                            price = 28000;
                            break;
                        case 3:
                            price = 42000;
                            break;
                        case 4:
                            price = 54000;
                            break;
                        case 5:
                            price = 66000;
                            break;
                        default:
                            price = 0;
                    }
                } else {
                    price = 66000 + (dateDuration - 5) * 11000;
                }

            }
            //set the price
            totalPrice = price * personCount;
            if (dateDuration === 1) {
                $('#ddPrice').text("(" + dateDuration + " day) " + "￥" + price + " x " + personCount + " person = ￥" + totalPrice);
            } else {
                $('#ddPrice').text("(" + dateDuration + " days) " + "￥" + price + " x " + personCount + " person = ￥" + totalPrice);
            }

        } else if (lessonTypeValue === 'On piste Guided tours of Akakura' || lessonTypeValue === 'Snowshoe tours') {

            switch (lessonTime) {
                case 'Morning':
                    price = 9500;
                    break;
                case 'Afternoon':
                    price = 9500;
                    break;
                case 'Full day':
                    price = 16000;
                    break;
                default:
                    price = 0;
            }
            //set the price
            price = price * dateDuration;


            totalPrice = price * personCount;
            if (dateDuration === 1) {
                $('#ddPrice').text("(" + dateDuration + " day) " + "￥" + price + " x " + personCount + " person = ￥" + totalPrice);
            } else {
                $('#ddPrice').text("(" + dateDuration + " days) " + "￥" + price + " x " + personCount + " person = ￥" + totalPrice);
            }

        } else if (lessonTypeValue === 'Ski Tests') {


            futherPriceCheck = true;
            $('#ddPrice').text("Please write down Course Requirement at message box, we will calculate the price for you.");


        } else {
            //backcountry/others
            futherPriceCheck = true;
            $('#ddPrice').text("Please write down Course Requirement at message box, we will calculate the price for you.");

        }

    }


    //set the deposit text
    // if (futherPriceCheck) {

    //     $('#modalDepositText').html(
    //         "We will send you (Deposit) payment link to your email address to confirm your booking.<br>" +
    //         "• Your reservation will be confirmed upon receiving a 10% deposit.<br>" +
    //         "The remaining balance must be paid in full at least 30 days prior to the lesson date."
    //     );

    // } else {
    //     $('#modalDepositText').html(
    //         "We will send you (Deposit) payment link to your email address to confirm your booking.<br>" +
    //         "Deposit is " + totalPrice * 0.1 + "yen (10% of the total lesson fee).<br>" +
    //         "• Your reservation will be confirmed upon receiving a 10% deposit.<br>" +
    //         "The remaining balance must be paid in full at least 30 days prior to the lesson date."
    //     );
    // }


    if (futherPriceCheck) {

        $('#modalDepositText').html(
            "We will send you (Deposit) payment link to your email address to confirm your booking.<br>" +
            "• Your reservation will be confirmed upon receiving a 10% deposit.<br>" +
            "The remaining balance must be paid in full at least 30 days prior to the lesson date."
        );

    } else {
        $('#modalDepositText').html(
            "Your total lesson fee is ¥" + totalPrice + ".<br>" +
            "We will send a payment link to your email address shortly.<br>" +
            "Your reservation will be confirmed once we have received your payment."
        );
    }
    $("#priceCalculate").val($('#ddPrice').text());


}


// Handle form submit
function handleSubmit(event) {


    event.preventDefault();
    const form = document.getElementById('feedbackForm');
    const formData = new FormData(form);
    const formValues = {};
    formData.forEach((value, key) => {
        formValues[key] = value;
    });
    console.log('Form submitted with values:', formValues);

}



