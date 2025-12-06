//Starting values
let checking_amt = 10
let savings_amt = 3
let goalName = document.getElementById('savings_goal')
let goalPrice = document.getElementById('goal_price')
let goalImg = document.getElementById('goal-img')
let goal_img = ''
let goal_price = 30
let goal_name = 'Backpack'
let goal_percent = (savings_amt/goal_price)*100
let goal_remaining = goal_price-savings_amt
document.getElementById('goal_price').innerText = `/$${goal_price}`

updateAmounts()
//icon menu switching
//savings
const savingsImage = document.getElementById('savings_img')
const transferImage = document.getElementById('transfer_img')
const summaryButton = document.getElementById('account_summary_button')
const summaryImage = document.getElementById('account_image')
const earnImage = document.getElementById('earn_image')

savingsImage.addEventListener('mouseover', () => savingsImage.src= '/assets/piggy.gif')
savingsImage.addEventListener('mouseout', () => savingsImage.src= '/assets/piggy.png')

transferImage.addEventListener('mouseover', () => transferImage.src= '/assets/transfer.gif')
transferImage.addEventListener('mouseout', () => transferImage.src= '/assets/transfer.png')

summaryButton.addEventListener('mouseover', ()=> summaryImage.src='/assets/wallet.gif')
summaryButton.addEventListener('mouseout', ()=> summaryImage.src='/assets/wallet.png')

earnImage.addEventListener('mouseover', ()=> earnImage.src='/assets/money6.gif')
earnImage.addEventListener('mouseout', ()=> earnImage.src='/assets/money.png')


function savings_goal_progress(){
    goal_percent= Math.floor((savings_amt/goal_price)*100)
    goal_remaining = goal_price-savings_amt
    document.getElementById('progress_bar').style.width = goal_percent + "%"
    document.getElementById('progress_bar').innerText = `${goal_percent}%`
    document.getElementById('percent').innerText = `${goal_percent}%`
    document.getElementById('goal_amt_remaining').innerText = `$${goal_remaining}`
    if(goal_price <= savings_amt){
        document.getElementById('progress_bar_cont').style='display:none'
        document.getElementById('savings_goal_cont').style='display:none'
        document.getElementById('savings_goal_box').innerHTML = `You reached your goal! <button class='btn btn-addCart'>Add ${goalName} to cart</button>`

    }
}
savings_goal_progress()

function select_goal(){
    const selected = document.querySelector('.form-check-input:checked')
    if(selected){
        goal_img = selected.dataset.imgSrc 
        goal_price = Number(selected.dataset.price)
        goal_name = selected.value
        console.log(goalPrice)
    }
    goalName.innerText= goal_name
    goalPrice.innerText = `$${goal_price}`
    goalImg.src = goal_img
    savings_goal_progress()
    
    
}

let products = [
    {'pname': 'StoryBook Kit',
        'price': 25,
        'image': 'https://www.lakeshorelearning.com/_next/image/?url=https%3A%2F%2Fimg.lakeshorelearning.com%2Fis%2Fimage%2FOCProduction%2Frr631%3Fwid%3D800%26qlt%3D85%26dpr%3Don%2C2%26pscan%3Dauto%26op_sharpen%3D0%26resMode%3Dsharp2%26op_usm%3D1.25%2C0.5%2C0%2C0&w=1920&q=75',
        'id':1
     },
     {'pname': 'Backpack',
        'price': 30,
        'image': 'https://cdn.printerval.com/unsafe/960x960/assets.printerval.com/2023/11/13/balo-dd7aafd4740bf4e8a49d649380745e5e.png',
        'id': 2
     },
     {'pname': 'Gel Pens',
        'price': 20,
        'image': 'https://abrighteryear.com/cdn/shop/files/DSC_7017.jpg?v=1738103906&width=1946',
        'id': 3
     },
     {'pname': 'Supplies Holder',
        'price': 15,
        'image': 'https://www.lakeshorelearning.com/_next/image/?url=https%3A%2F%2Fimg.lakeshorelearning.com%2Fis%2Fimage%2FOCProduction%2Ftt304bp%3Fwid%3D800%26qlt%3D85%26dpr%3Don%2C2%26pscan%3Dauto%26op_sharpen%3D0%26resMode%3Dsharp2%26op_usm%3D1.25%2C0.5%2C0%2C0&w=1920&q=75',
        'id':4
     },
     {'pname': 'Unicorn Diary',
        'price': 15,
        'image': 'https://m.media-amazon.com/images/I/71D8-ukPPXL.jpg',
        'id':6
     },
     {'pname': 'Sparkly Notebook',
        'price': 10,
        'image': 'https://m.media-amazon.com/images/I/71GHBzSrjxL._AC_UF1000,1000_QL80_.jpg',
        'id':7
     },

]

products.forEach(products =>{
    createProducts(products.pname, products.price, products.image, products.id)
})

function createProducts(productName, productPrice, productImage, id){
    productPrice = Number(productPrice)
    const productList = document.getElementById('product_list')
    const formCheck = document.createElement('div')
    formCheck.classList.add('form-check', 'card', 'col-5', 'd-flex', 'justify-content-center', 'border-0', 'shadow-sm', 'rounded', 'p-3')
    const label = document.createElement('label')
    label.classList.add('form-check-label', 'text-center')
    label.htmlFor='radioDefault'+id
    const image = document.createElement('img')
    image.classList.add('card-img-top')
    image.src = productImage
    const input = document.createElement('input')
    input.classList.add('form-check-input')
    input.type='radio'
    input.name='radioDefault'
    input.id='radioDefault'+id
    input.value=productName
    input.dataset.imgSrc=productImage
    input.dataset.price = productPrice
    const cardBody = document.createElement('div')
    cardBody.classList.add('card-body', 'text-center')
    const proName = document.createElement('p')
    proName.classList.add('card-text')
    proName.innerText = productName
    const ProPrice= document.createElement('p')
    ProPrice.classList.add('card-text')
    ProPrice.innerText= `$${productPrice}`
    productList.append(formCheck)
    formCheck.append(label)
    label.append(image, input, cardBody)
    cardBody.append(proName, ProPrice)
    
}

function updateAmounts(){
    document.querySelectorAll('.checking_amt').forEach(i=>{i.innerText = `$${checking_amt}`})
    document.querySelectorAll('.savings_amt').forEach(i=>{i.innerText = `$${savings_amt}`})
    savings_goal_progress()

}

function earnMoney(amount, id, activityName){
checking_amt += amount
let date = new Date()
    let formattedDate = date.toLocaleString("en-US", {
        month: "2-digit",
        day: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      })
console.log(id)
let current_btn = document.getElementById(id)
current_btn.innerHTML=`<div class="spinner-border" role="status" style="width: 1em; height: 1em;">
<span class="visually-hidden">Loading...</span>
</div>`
setTimeout(()=>{current_btn.innerHTML=`<i class="fa-regular fa-circle-check"></i>`
setTimeout(()=>{
    current_btn.innerText = 'Apply'
},500)},500)

checkingTransactionList(activityName, amount, formattedDate , checking_amt, 'text-success', '+')
updateAmounts()
}
//Transfer Money
function transfer(){
    const transferForm = document.getElementById('transferForm')
    const fromAccount = document.getElementById('transferFrom').value
    const toAccount = document.getElementById('transferTo').value
    let amount = Number(document.getElementById('amount').value)
    const errorMessage = document.getElementById('trans_error_message')
    const transAlert = document.getElementById('trans_alert')
    const transButt = document.getElementById('trans_butt')
    console.log(fromAccount, toAccount, amount)
    let date = new Date()
    let formattedDate = date.toLocaleString("en-US", {
        month: "2-digit",
        day: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      })
      let remaining = 0

    if(amount){
        
   
    if (fromAccount == toAccount){
        transAlert.style.display='block'
        errorMessage.innerText = `To and From Accounts must be different!`
        document.getElementById('transferTo').value = 'default'

    }else if (fromAccount == 'checking' && checking_amt < amount){
        transAlert.style.display='block'
        errorMessage.innerText = `Not enough moola! Please enter a smaller amount`
        amount = 0

    }else if (fromAccount == 'savings' && savings_amt < amount){
        transAlert.style.display='block'
        errorMessage.innerText = `Not enough moola! Please enter a smaller amount`

    }else{
        transAlert.style.display='none'
    if (fromAccount == 'checking'){
        checking_amt = Number(checking_amt - amount)
        remaining = checking_amt
        transButt.innerText = 'Transferring...'
        setTimeout(()=>{
            transButt.innerText = 'Completed!'
            setTimeout(()=>{transButt.innerText = 'Transfer'
                transferForm.reset()

            }, 1000)},2000)
            checkingTransactionList(`Transfered to: 
                 ${toAccount}`, `${amount}`, formattedDate , remaining, 'text-danger', '-')

    }else if(fromAccount == 'savings'){
        savings_amt = Number(savings_amt - amount)
        remaining = savings_amt
        transButt.innerText = 'Transferring...'
        setTimeout(()=>{
            transButt.innerText = 'Completed!'
            setTimeout(()=>{transButt.innerText = 'Transfer'
                transferForm.reset()

            }, 1000)},2000)
            savingsTransactionList(`Transfered to: 
                ${toAccount}`, `${amount}`, formattedDate , remaining, 'text-danger', '-')
            
        }
        

    if(toAccount == 'checking'){
        checking_amt += amount
        remaining = checking_amt
        checkingTransactionList(`Transfered from: 
            ${fromAccount}`, `${amount}`, formattedDate , remaining, 'text-success', '+')
    }else if (toAccount == 'savings'){
        savings_amt += amount
        remaining = savings_amt
        savingsTransactionList(`Transfered from: 
            ${fromAccount}`, `${amount}`, formattedDate , remaining, 'text-success', '+')
    }
    
    updateAmounts()
}}else{
    transAlert.style.display='block'
        errorMessage.innerText = `Please Enter an Amount`
       

}
}

function sendMoney(){
    const sendForm = document.getElementById('sendFriend')
    const fromAccount = document.getElementById('sendFrom').value
    const toAccount = document.getElementById('send_name').value
    
    let amount = Number(document.getElementById('send_amount').value)
    const errorMessage = document.getElementById('send_error_message')
    const transAlert = document.getElementById('send_alert')
    const transButt = document.getElementById('send_butt')
    console.log(fromAccount, toAccount, amount)
    let date = new Date()
    let formattedDate = date.toLocaleString("en-US", {
        month: "2-digit",
        day: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      })
   
    if(amount){
      
   
   if (fromAccount == 'checking' && checking_amt < amount){
        transAlert.style.display='block'
        errorMessage.innerText = `Not enough moola! Please enter a smaller amount`
        amount = 0

    }else if (fromAccount == 'savings' && savings_amt < amount){
        transAlert.style.display='block'
        errorMessage.innerText = `Not enough moola! Please enter a smaller amount`

    }else{
        transAlert.style.display='none'
    if (fromAccount == 'checking'){
        checking_amt = Number(checking_amt - amount)
        remaining = checking_amt
        transButt.innerText = 'Sending...'
        setTimeout(()=>{
            transButt.innerText = 'Completed!'
            setTimeout(()=>{transButt.innerText = 'Send'
                sendForm.reset()

            }, 1000)},2000)
            checkingTransactionList(`Sent Money to ${toAccount}`, `${amount}`, formattedDate , remaining, 'text-danger', '-')
    }else if(fromAccount == 'savings'){
        savings_amt = Number(savings_amt - amount)
        remaining = savings_amt
        transButt.innerText = 'Sending...'
        setTimeout(()=>{
            transButt.innerText = 'Completed!'
            setTimeout(()=>{transButt.innerText = 'send'
                sendForm.reset()

            }, 1000)},2000)
            savingsTransactionList(`Sent Money to ${toAccount}`, `${amount}`, formattedDate , remaining, 'text-danger', '-')
        }

    
    updateAmounts()
  
}}else{
    transAlert.style.display='block'
        errorMessage.innerText = `Please Enter an Amount`
       

}
}

function checkingTransactionList(transName, transAmt, transDate, transRemaining, transMoneyClass, transPlusOrMinus){
    const checking_transactions= document.getElementById('checking_transactions')
    let TransactionName= transName
    let transactionAmount = transAmt
    let date = transDate
    let remaining = transRemaining
    let moneyClass = transMoneyClass
    let plusOrMinus = transPlusOrMinus
    let hr = document.createElement('hr')

    const inDiv = document.createElement('div')
    inDiv.classList.add('ind_checking_trans')
    const transNameDiv = document.createElement('div')
    transNameDiv.classList.add('d-flex','flex-lg-row', 'flex-column', 'text-center','justify-content-lg-between', 'justify-content-center')
    const transLowerDiv= document.createElement('div')
    transLowerDiv.classList.add('d-flex', 'flex-lg-row', 'flex-column', 'text-lg-center','justify-content-lg-between', 'justify-content-center')
    transLowerDiv.innerHTML = `
    <p class="card-text text-center"><small class="text-body-secondary">${date}</small></p>
   <p class="card-text text-center"><small class="text-body-secondary">New Balance: $${remaining}</small></p>`
    transNameDiv.innerHTML = `<h5 class="card-title">${TransactionName}</h5>
    <h5 class="${moneyClass}">${plusOrMinus} $${transactionAmount}</h5>`

    checking_transactions.append(inDiv)
    inDiv.append(transNameDiv, transLowerDiv, hr)

}

function savingsTransactionList(transName, transAmt, transDate, transRemaining, transMoneyClass, transPlusOrMinus){
    const savings_transactions= document.getElementById('savings_transactions')
    let TransactionName= transName
    let transactionAmount = transAmt
    let date = transDate
    let remaining = transRemaining
    let moneyClass = transMoneyClass
    let plusOrMinus = transPlusOrMinus
    let hr = document.createElement('hr')

    const inDiv = document.createElement('div')
    inDiv.classList.add('ind_savings_trans')
    const transNameDiv = document.createElement('div')
    transNameDiv.classList.add('d-flex', 'justify-content-between')
    const transLowerDiv= document.createElement('div')
    transLowerDiv.classList.add('d-flex', 'flex-lg-row', 'flex-column', 'text-lg-center','justify-content-lg-between', 'justify-content-center')
    transLowerDiv.innerHTML = `
    <p class="card-text text-center"><small class="text-body-secondary">${date}</small></p>
   <p class="card-text text-center"><small class="text-body-secondary">New Balance: $${remaining}</small></p>`
    transNameDiv.innerHTML = `<h5 class="card-title">${TransactionName}</h5>
    <h5 class="${moneyClass}">${plusOrMinus} $${transactionAmount}</h5>`

    savings_transactions.append(inDiv)
    inDiv.append(transNameDiv, transLowerDiv, hr)

}

//account number
let accountNumber = '1569-8956-3254'
document.getElementById('account_number').innerText = accountNumber

const viewAccountNumber = document.getElementById('view_account')

viewAccountNumber.addEventListener('click', () => {
    viewAccountNumber.classList.toggle('fa-eye')
    viewAccountNumber.classList.toggle('fa-eye-slash')
    if(viewAccountNumber.classList.contains('fa-eye-slash')){
    accountNumber = document.getElementById('account_number').innerText= '****-****-'+ accountNumber.toString().slice(-4)}else
    {
        document.getElementById('account_number').innerText = '1569-8956-3254'
    }
} )

let funFacts = [
    "Money is really old! People started using special items as money around 3,000 BCE in Mesopotamia.",
    "Shells were once money. Cowrie shells were used like coins in many parts of the world.",
    "Salt was money too. The word 'salary' comes from salt, because Roman soldiers were sometimes paid with it.",
    "Giant stones were used as money. On Yap Island, people used huge stone disks called Rai stones.",
    "The first paper money was made in China about 1,200 years ago.",
    "Coins were made of gold and silver in ancient times because those metals were valuable.",
    "Only about 8% of the world’s money is physical cash. The rest is digital, like in bank accounts.",
    "The U.S. once printed a $100,000 bill! It was used only between banks.",
    "The Secret Service was created to stop fake money before it started protecting presidents.",
    "A penny costs more to make than it’s worth. It costs about 2 cents to make 1 penny.",
    "Banks keep your money safe when you’re not using it.",
    "Every country has its own currency. For example, Japan uses yen, and Mexico uses pesos.",
    "Some countries share money. The euro is used in many European countries like France, Germany, and Spain.",
    "Plastic money exists! Some countries, like Australia, use polymer banknotes that don’t tear easily.",
    "Coins have ridges so people can tell them apart by touch and to prevent shaving off metal.",
    "The dollar sign ($) may have come from writing the letters U and S together.",
    "The bald eagle appears on many U.S. coins as a symbol of freedom.",
    "Money is a way to trade things without bartering. Before money, people swapped goods like apples for shoes.",
    "The U.S. once made a half-cent coin. It was used in the 1800s.",
    "The $1 bill has hidden tiny designs. Some people say you can spot little owls or spiders in the artwork."
  ];
  

 

  function moneyFacts(){
    let rando = Math.floor(Math.random() * funFacts.length )
    console.log(rando)
    console.log(funFacts[rando])
  
    randoimg = Math.floor(Math.random()*10)


    document.getElementById('fun_facts').innerText= funFacts[rando]
    
    document.getElementById('fun_facts_img').src=`/assets/money${randoimg}.gif`}
  moneyFacts()


