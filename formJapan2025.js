//if Type change,Lesson Type display will change
$(document).ready(function () {

  //set the date input to today
  let today = new Date().toISOString().split("T")[0];
  document.getElementById('birthday').max = today;
  document.getElementById('date').min = today;

  //set the select box from the url
  setLessonTypeByURL();

  //XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX!
  function setLessonTypeByURL() {

    //get the value of the type from the url
    const urlParamslessonType = new URLSearchParams(window.location.search).get('lessonType');



    const radioButtons = document.querySelectorAll('input[name="ご希望タイプ"]');
    const lessonTypeSelect = document.getElementById('lessonTypeSelect');


    if (urlParamslessonType === 'private') {
      
      //default private lesson is ski
      changeLessonTypeSelect('スキー');

      radioButtons.forEach(radio => {
        if (radio.value === 'スキー') {
          radio.checked = true;

        }
      });
      lessonTypeSelect.value = 'プライベートレッスン大人';
      changeLessonTimeSelect('プライベートレッスン大人');
      personSelectDisplay('プライベートレッスン大人');
    } else if (urlParamslessonType === 'groupSki') {
      
      changeLessonTypeSelect('スキー');

      radioButtons.forEach(radio => {
        if (radio.value === 'スキー') {
          radio.checked = true;
        }
      });
      lessonTypeSelect.value = '大人スキーレッスン（グループ）';
      changeLessonTimeSelect('大人スキーレッスン（グループ）');
      personSelectDisplay('大人スキーレッスン（グループ）');

    }else if (urlParamslessonType === 'groupSnowboard') {
      
      changeLessonTypeSelect('スノーボード');

      radioButtons.forEach(radio => {
        if (radio.value === 'スノーボード') {
          radio.checked = true;
        }
      });
      lessonTypeSelect.value = '大人スノーボードレッスン（グループ）';
      changeLessonTimeSelect('大人スノーボードレッスン（グループ）');
      personSelectDisplay('大人スノーボードレッスン（グループ）');


    }else if (urlParamslessonType === 'privateKids') {
      
      changeLessonTypeSelect('スキー');

      radioButtons.forEach(radio => {
        if (radio.value === 'スキー') {
          radio.checked = true;
        }
      });
      lessonTypeSelect.value = 'プライベートレッスン子供';
      changeLessonTimeSelect('プライベートレッスン子供');
      personSelectDisplay('プライベートレッスン子供');

    }else if (urlParamslessonType === 'junior') {
      
      changeLessonTypeSelect('スキー');

      radioButtons.forEach(radio => {
        if (radio.value === 'スキー') {
          radio.checked = true;
        }
      });
      lessonTypeSelect.value = 'ジュニアスキーグループ（初めて）';
      changeLessonTimeSelect('ジュニアスキーグループ（初めて）');
      personSelectDisplay('ジュニアスキーグループ（初めて）');

    }else if (urlParamslessonType === 'kids') {
      
      changeLessonTypeSelect('スキー');

      radioButtons.forEach(radio => {
        if (radio.value === 'スキー') {
          radio.checked = true;
        }
      });
      lessonTypeSelect.value = 'キッズスキーレッスン（3歳～未就学児）';
      changeLessonTimeSelect('キッズスキーレッスン（3歳～未就学児）');
      personSelectDisplay('キッズスキーレッスン（3歳～未就学児）');

    } else if (urlParamslessonType === 'family') {
      changeLessonTypeSelect('その他');

      radioButtons.forEach(radio => {
        if (radio.value === 'その他') {
          radio.checked = true;
        }
      });
      lessonTypeSelect.value = 'ファミリーレッスン';
      changeLessonTimeSelect('ファミリーレッスン');
      personSelectDisplay('ファミリーレッスン');
    } else if (urlParamslessonType === 'tour') {
      changeLessonTypeSelect('その他');

      radioButtons.forEach(radio => {
        if (radio.value === 'その他') {
          radio.checked = true;
        }
      });
      lessonTypeSelect.value = '赤倉ゲレンデツアー';
      changeLessonTimeSelect('赤倉ゲレンデツアー');
      personSelectDisplay('赤倉ゲレンデツアー');
    }else if (urlParamslessonType === 'snowshoe') {
      changeLessonTypeSelect('その他');

      radioButtons.forEach(radio => {
        if (radio.value === 'その他') {
          radio.checked = true;
        }
      });
      lessonTypeSelect.value = 'スノーシューツアー（プライベート）';
      changeLessonTimeSelect('スノーシューツアー（プライベート）');
      personSelectDisplay('スノーシューツアー（プライベート）');
    } else if (urlParamslessonType === 'skiTest') {
      changeLessonTypeSelect('その他');

      radioButtons.forEach(radio => {
        if (radio.value === 'その他') {
          radio.checked = true;
        }
      });
      lessonTypeSelect.value = 'スキー技術検定';
      changeLessonTimeSelect('スキー技術検定');
      personSelectDisplay('スキー技術検定');
    }
    
  }



  $('input[name="ご希望タイプ"]').change(function () {
    changeLessonTypeSelect($('input[name="ご希望タイプ"]:checked').val());


  });




  function changeLessonTypeSelect(value) {
    const lessonTypeSelect = document.getElementById('lessonTypeSelect');
    const options = lessonTypeSelect.options;

    lessonTypeSelect.selectedIndex = -1; // Reset selected index to -1
    for (let i = 0; i < options.length; i++) {
      options[i].style.display = 'none'; // Hide all options by default

      changeLessonTimeSelect();//reset lesson time select 
    }




    //show the Lesson Type options By Type
    if (value === 'スキー') {
      for (let i = 0; i < options.length; i++) {

        if (options[i].value !== 'プライベートレッスン大人' && options[i].value !== 'プライベートレッスン子供'
          && options[i].value !== 'ファミリーレッスン' && options[i].value !== 'ジュニアスキーグループ（初めて）'
          && options[i].value !== 'ジュニアスキーグループ（経験あり）' && options[i].value !== 'キッズスキーレッスン（3歳～未就学児）'
          && options[i].value !== '大人スキーレッスン（グループ）' && options[i].value !== 'スキー技術検定'
        ) {

          options[i].style.display = 'none';
        } else {
          options[i].style.display = 'block';
        }
      }
    } else if (value === 'スノーボード') {
      for (let i = 0; i < options.length; i++) {

        if (options[i].value !== 'プライベートレッスン大人' && options[i].value !== 'プライベートレッスン子供'
          && options[i].value !== 'ファミリーレッスン' && options[i].value !== '大人スノーボードレッスン（グループ）'
        ) {

          options[i].style.display = 'none';
        } else {
          options[i].style.display = 'block';

        }
      }

    } else if (value === 'その他') {
      for (let i = 0; i < options.length; i++) {

        if (options[i].value !== 'ファミリーレッスン'
          && options[i].value !== '赤倉ゲレンデツアー'
          && options[i].value !== 'スキー技術検定'
          && options[i].value !== 'スノーシューツアー（グループ）'
          && options[i].value !== 'スノーシューツアー（プライベート）'
          && options[i].value !== 'その他'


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


    const lessonType = $(this).val();


    changeLessonTimeSelect(lessonType);
    personSelectDisplay(lessonType);



  });

  //if Person Type Change person Select will change
  function personSelectDisplay(value) {

    const numberOfChild = document.getElementById('numberOfChild');
    const numberOfAdult = document.getElementById('numberOfAdult');

    numberOfChild.value = "0";
    numberOfAdult.value = "0";
    if (value === 'プライベートレッスン大人' || value === '大人スキーレッスン（グループ）'
      || value === '大人スノーボードレッスン（グループ）'
    ) {

      numberOfChild.disabled = true;
      numberOfAdult.disabled = false;
    } else if (value === 'プライベートレッスン子供' || value === 'キッズスキーレッスン（3歳～未就学児）'
      || value === 'ジュニアスキーグループ（初めて）' || value === 'ジュニアスキーグループ（経験あり）'
    ) {
      numberOfChild.disabled = false;
      numberOfAdult.disabled = true;

    } else {
      numberOfChild.disabled = false;
      numberOfAdult.disabled = false;
    }
  }

  //Change Lesson Time Select By Lesson Type
  function changeLessonTimeSelect(value) {

    const lessonTimeSelect = document.getElementById('lessonTimeSelect');
    const options = lessonTimeSelect.options;
    // Hide all options by default
    for (let i = 0; i < options.length; i++) {
      options[i].style.display = 'none';
    }
    lessonTimeSelect.selectedIndex = -1;// Reset selected index to -1


    if (value === 'プライベートレッスン大人' || value === 'プライベートレッスン子供') {
      for (let i = 0; i < options.length; i++) {

        if (

          options[i].value !== 'プライベート早朝（1時間）'
          && options[i].value !== 'プライベート午前（2時間）'
          && options[i].value !== 'プライベート午後（2時間）'
          && options[i].value !== 'プライベート午前（3時間）'
          && options[i].value !== 'プライベート午後（3時間）'
          && options[i].value !== 'プライベート１日（4時間）'
          && options[i].value !== 'プライベートワイド１日（5時間）'
        ) {

          options[i].style.display = 'none';
        } else {
          options[i].style.display = 'block';
        }
      }


    } else if (value === 'ファミリーレッスン') {
      for (let i = 0; i < options.length; i++) {

        if (

          options[i].value !== '半日（2時間）'
          && options[i].value !== '１日（4時間）'
          && options[i].value !== 'ワイド１日（5時間）'
        ) {

          options[i].style.display = 'none';
        } else {
          options[i].style.display = 'block';
        }
      }


    } else if (value === 'ジュニアスキーグループ（初めて）' || value === 'ジュニアスキーグループ（経験あり）'
      || value === '大人スキーレッスン（グループ）' || value === '大人スノーボードレッスン（グループ）'
    ) {


      for (let i = 0; i < options.length; i++) {

        if (
          options[i].value !== 'グループ午前(2時間)'
          && options[i].value !== 'グループ午後(2時間)'
          && options[i].value !== 'グループ１日(4時間)') {

          options[i].style.display = 'none';
        } else {
          options[i].style.display = 'block';
        }
      }
    } else if (value === 'キッズスキーレッスン（3歳～未就学児）') {


      for (let i = 0; i < options.length; i++) {

        if (
          options[i].value !== 'キッズ午前(1.5時間)'
          && options[i].value !== 'キッズ午後(1.5時間)'
          && options[i].value !== 'キッズ１日（3時間）'
        ) {

          options[i].style.display = 'none';
        } else {
          options[i].style.display = 'block';
        }
      }
    } else if (
      value === 'スノーシューツアー（グループ）'
      || value === '赤倉ゲレンデツアー') {
      for (let i = 0; i < options.length; i++) {

        if (

          options[i].value !== '午前'
          && options[i].value !== '午後'
          && options[i].value !== '１日'
        ) {

          options[i].style.display = 'none';
        } else {
          options[i].style.display = 'block';
        }
      }
    } else if (
      value === 'スノーシューツアー（プライベート）') {
      for (let i = 0; i < options.length; i++) {

        if (
          options[i].value !== '半日'
          && options[i].value !== '１日'
        ) {

          options[i].style.display = 'none';
        } else {
          options[i].style.display = 'block';
        }
      }
    } else if (
      value === 'スキー技術検定'
      || value === 'その他') {
      for (let i = 0; i < options.length; i++) {

        if (
          options[i].value !== 'その他'
        ) {

          options[i].style.display = 'none';
        } else {
          options[i].style.display = 'block';
          lessonTimeSelect.value = "その他";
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
    if(name && age){
      dataArr.push(`${name}:${age}`);
    }
  });

  const dataStr = dataArr.join("、"); // 「、」で区切る
  document.getElementById("participantsData").value =  dataStr;

  if ($("#feedbackForm")[0].reportValidity()) {

    let errorChecked = false;




    let numberOfChildren = Number($('#numberOfChild').val());
    let numberOfAdults = Number($('#numberOfAdult').val());


    const lessonType = $('#lessonTypeSelect').val();

    // if (
    //     (lessonType === 'スノーシューツアー（グループ）'
    //         || lessonType === '赤倉ゲレンデツアー')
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
  const personCount = Number($('select[name="子供"]').val()) + Number($('select[name="大人"]').val());
  let futherPriceCheck = false;
  //SET name
  $('#ddName').text($('#お名前').val());
  //SET email
  $('#ddEmail').text($('#メールアドレス').val());

  //SET lesson
  const lessonTypeValue = $('#lessonTypeSelect').val()
  if (lessonTypeValue === 'プライベートレッスン大人' || lessonTypeValue === 'プライベートレッスン子供'
  ) {
    $('#ddLesson').text($('input[name="ご希望タイプ"]:checked').val() + " " + lessonTypeValue);

  } else {

    $('#ddLesson').text(lessonTypeValue);
  }


  //SET lesson date and time
  const lessonTime = $('#lessonTimeSelect').val();
  let lessonTimeText = lessonTime;
  if (lessonTime === 'その他') {
    lessonTimeText = "";
  } else {

  }

  const date = new Date($('#date').val());
  const dateDuration = Number($('select[name="レッスン日数:"]').val());
  const dateDurationAdd = dateDuration - 1;


  if ((lessonTypeValue === "大人スキーレッスン（グループ）" || lessonTypeValue === "大人スノーボードレッスン（グループ）") && personCount == 1) {
    if (dateDurationAdd > 0) {

      const endDate = new Date(date);
      endDate.setDate(date.getDate() + dateDurationAdd);


      $('#ddTime').html(date.toISOString().split('T')[0] + 'から' + endDate.toISOString().split('T')[0] + "まで" + lessonTimeText + "<p id='ddTimeGroupText' style='font-size: xx-small; color: #606060;'>お一人での催行を実施する場合は同料金にてレッスン時間が短縮されます </p>")

    } else {
      $('#ddTime').html(date.toISOString().split('T')[0] + lessonTimeText + "<p id='ddTimeGroupText' style='font-size: xx-small; color: #606060;'>お一人での催行を実施する場合は同料金にてレッスン時間が短縮されます </p>");
    }
  } else if (dateDurationAdd > 0) {

    const endDate = new Date(date);
    endDate.setDate(date.getDate() + dateDurationAdd);


    $('#ddTime').text(date.toISOString().split('T')[0] + 'から' + endDate.toISOString().split('T')[0] + "まで" + lessonTimeText);

  } else {
    $('#ddTime').text(date.toISOString().split('T')[0] + lessonTimeText);
  }


  //SET price

  let price = 0;
  let totalPrice = 0;


  if (dateDuration === 0 && isNaN(personCount)) {
    futherPriceCheck = true;
    $('#ddPrice').text("金額はメールで確認することになるのでメッセージ欄にご希望のレッスン人数と日数を記入してください。");

  } else if (dateDuration === 0) {
    futherPriceCheck = true;
    $('#ddPrice').text("金額はメールで確認することになるのでメッセージ欄にご希望のレッスン日数を記入してください。");

  } else if (isNaN(personCount)) {
    futherPriceCheck = true;
    $('#ddPrice').text("金額はメールで確認することになるのでメッセージ欄にご希望のレッスン人数を記入してください。");

  } else {

    if (lessonTypeValue === 'プライベートレッスン大人' || lessonTypeValue === 'プライベートレッスン子供') {

      switch (lessonTime) {
        case 'プライベート早朝（1時間）':
          price = 11000;
          break;
        case 'プライベート午前（2時間）':
          price = 19000;
          break;
        case 'プライベート午後（2時間）':
          price = 19000;
          break;
        case 'プライベート午前（3時間）':
          price = 25000;
          break;
        case 'プライベート午後（3時間）':
          price = 25000;
          break;
        case 'プライベート１日（4時間）':
          price = 30000;
          break;
        case 'プライベートワイド１日（5時間）':
          price = 36000;
          break;
        default:
          price = 0;
      }

      const extraPerson = personCount - 2;

      if (personCount > 2) {
        switch (lessonTime) {
          case 'プライベート早朝（1時間）':
            price += extraPerson * 1500;
            break;
          case 'プライベート午前（2時間）':
            price += extraPerson * 2000;
            break;
          case 'プライベート午後（2時間）':
            price += extraPerson * 2000;
            break;
          case 'プライベート午前（3時間）':
            price += extraPerson * 2500;
            break;
          case 'プライベート午後（3時間）':
            price += extraPerson * 2500;
            break;
          case 'プライベート１日（4時間）':
            price += extraPerson * 3000;
            break;
          case 'プライベートワイド１日（5時間）':
            price += extraPerson * 3500;
            break;
          default:
            price += 0;
        }

      }
      totalPrice = price * dateDuration;
      //set the price   
      $('#ddPrice').text("(" + personCount + " 人) " + price + "円 x " + dateDuration + "日 = " + totalPrice + "円");





    } else if (lessonTypeValue === '大人スキーレッスン（グループ）' || lessonTypeValue === '大人スノーボードレッスン（グループ）') {

      if (lessonTime === 'グループ１日(4時間)') {
        price = 13500 * personCount;
      } else {
        price = 8500 * personCount;
      }


      //set the price
      totalPrice = price * dateDuration;
      $('#ddPrice').text("(" + personCount + " 人) " + price + "円 x " + dateDuration + "日 = " + totalPrice + "円");

    } else if (lessonTypeValue === 'ジュニアスキーグループ（初めて）' || lessonTypeValue === 'ジュニアスキーグループ（経験あり）') {

      if (lessonTime === 'グループ午前(2時間)' || lessonTime === 'グループ午後(2時間)') {
        if (dateDuration < 6) {
          switch (dateDuration) {
            case 1:
              price = 6000;
              break;
            case 2:
              price = 12000;
              break;
            case 3:
              price = 18000;
              break;
            case 4:
              price = 23000;
              break;
            case 5:
              price = 29000;
              break;
            default:
              price = 0;
          }
        } else {
          price = 29000 + (dateDuration - 5) * 5000;
        }

      } else if (lessonTime === 'グループ１日(4時間)') {
        if (dateDuration < 6) {
          switch (dateDuration) {
            case 1:
              price = 9000;
              break;
            case 2:
              price = 18000;
              break;
            case 3:
              price = 27000;
              break;
            case 4:
              price = 34000;
              break;
            case 5:
              price = 41000;
              break;
            default:
              price = 0;
          }
        } else {
          price = 41000 + (dateDuration - 5) * 7000;
        }

      }


      //set the price
      totalPrice = price * personCount;
      if ($("#用具レンタル_0").is(":checked")) {

        //rental price
        let rentalPrice = 0;

        if (dateDuration < 6) {
          switch (dateDuration) {
            case 1:
              rentalPrice = 3500;
              break;
            case 2:
              rentalPrice = 6000;
              break;
            case 3:
              rentalPrice = 8200;
              break;
            case 4:
              rentalPrice = 9800;
              break;
            case 5:
              rentalPrice = 11600;
              break;
            default:
              rentalPrice = 0;

          }
        } else {
          rentalPrice = 11600 + (dateDuration - 5) * 1600;
        }
        rentalPrice = rentalPrice * personCount;
        totalPrice += rentalPrice;
        $('#ddPrice').text("(" + dateDuration + "日) " + price + "円 x " + personCount + "人 + レンタル " + rentalPrice + "円" + " = " + totalPrice + "円");

      } else {
        $('#ddPrice').text("(" + dateDuration + "日) " + price + "円 x " + personCount + "人 = " + totalPrice + "円");
      }


    } else if (lessonTypeValue === 'キッズスキーレッスン（3歳～未就学児）') {

      switch (lessonTime) {
        case 'キッズ午前(1.5時間)':
          price = 7000;
          break;
        case 'キッズ午後(1.5時間)':
          price = 7000;
          break;
        case 'キッズ１日（3時間）':
          price = 12000;
          break;
        default:
          price = 0;
      }
      //set the price
      price = price * personCount;


      totalPrice = price * dateDuration;
      $('#ddPrice').text("(" + personCount + " 人) " + price + "円 x " + dateDuration + "日 = " + totalPrice + "円");

    } else if (lessonTypeValue === 'ファミリーレッスン') {



      switch (lessonTime) {
        case '半日（2時間）':
          price = 20000;
          break;
        case '１日（4時間）':
          price = 31000;
          break;
        case 'ワイド１日（5時間）':
          price = 37000;
          break;
        default:
          price = 0;
      }

      //set the price
      totalPrice = price * dateDuration;
      $('#ddPrice').text(price + "円 x " + dateDuration + "日 = " + totalPrice + "円");


    } else if (lessonTypeValue === '赤倉ゲレンデツアー') {



      switch (lessonTime) {
        case '午前':
          price = 9000;
          break;
        case '午後':
          price = 9000;
          break;
        case '１日':
          price = 13000;
          break;
        default:
          price = 0;
      }

      //set the price
      price = price * personCount;

      totalPrice = price * dateDuration;
      $('#ddPrice').text("(" + personCount + " 人) " + price + "円 x " + dateDuration + "日 = " + totalPrice + "円");


    } else if (lessonTypeValue === 'スノーシューツアー（グループ）') {



      switch (lessonTime) {
        case '午前':
          price = 9000;
          break;
        case '午後':
          price = 9000;
          break;
        case '１日':
          price = 14000;
          break;
        default:
          price = 0;
      }

      //set the price
      price = price * personCount;

      totalPrice = price * dateDuration;
      $('#ddPrice').text("(" + personCount + " 人) " + price + "円 x " + dateDuration + "日 = " + totalPrice + "円");


    } else if (lessonTypeValue === 'スノーシューツアー（プライベート）') {



      switch (lessonTime) {

        case '半日':
          price = 22000;
          break;
        case '１日':
          price = 30000;
          break;
        default:
          price = 0;
      }

      const extraPerson = personCount - 2;

      if (personCount > 2) {
        switch (lessonTime) {
          case '半日':
            price += extraPerson * 4000;
            break;
          case '１日':
            price += extraPerson * 8000;
            break;

          default:
            price += 0;
        }

      }
      totalPrice = price * dateDuration;

      if ($("#用具レンタル_0").is(":checked")) {

        //rental price
        let rentalPrice = 1500;


        rentalPrice = rentalPrice * personCount;
        totalPrice += rentalPrice;
        $('#ddPrice').text("(" + dateDuration + "日) " + price + "円 x " + personCount + "人 + レンタル " + rentalPrice + "円" + " = " + totalPrice + "円");

      } else {
        $('#ddPrice').text("(" + dateDuration + "日) " + price + "円 x " + personCount + "人 = " + totalPrice + "円");
      }


    } else {
      //backcountry/others
      futherPriceCheck = true;
      $('#ddPrice').text("金額はメールで確認することになるのでメッセージ欄にご希望を記入してください。");

    }

  }


  //set the deposit text
  if (futherPriceCheck) {

    $('#modalDepositText').html(
      "We will send you (Deposit) payment link to your email address to confirm your booking.<br>" +
      "窶｢ Your reservation will be confirmed upon receiving a 10% deposit.<br>" +
      "*Please note that the deposit is non-refundable under any circumstances."
    );

  } else {
    $('#modalDepositText').html(
      "We will send you (Deposit) payment link to your email address to confirm your booking.<br>" +
      "Deposit is " + totalPrice * 0.1 + "yen (10% of the total lesson fee).<br>" +
      "窶｢ Your reservation will be confirmed upon receiving a 10% deposit.<br>" +
      "*Please note that the deposit is non-refundable under any circumstances."
    );
    
  }
  $("#priceCalculate").val( $('#ddPrice').text());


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


