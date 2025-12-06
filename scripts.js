function toggleAccountNo(){
    const eyeBtn = document.getElementById('see-acc-number')
    const accountNumber=document.getElementById('accNo')
    eyeBtn.addEventListener('click', ()=>{
    eyeBtn.classList.toggle('fa-eye')
eyeBtn.classList.toggle('fa-eye-slash')})

}
let balance = 1000
document.getElementById('account-balance').innerText=`$${balance}`

function deposit(){
    const amountIn = document.getElementById('amount-in')
    const amountToDeposit = Number(amountIn.value)
    balance += amountToDeposit
    document.getElementById('account-balance').innerText = `$${balance}`;

    const listGroupItem=document.createElement('a')
    listGroupItem.classList.add('list-group-item', 'list-group-item-action')

    const transList = document.getElementById('transList')
    const a1= document.createElement('a')
    a1.classList.add('list-group-item', 'list-group-item-action')
    a1.href="#"
    const topPart = document.createElement('div')
    topPart.classList.add('d-flex', 'w-100', 'justify-content-between')
    const h5 = document.createElement('h5')
    h5.classList.add('mb-1')
    h5.innerText='Deposit Transfer'
    const amount = document.createElement('div')
    amount.classList.add('fs-5', 'text-success')
    amount.innerText=`+$${amountToDeposit}`
    topPart.append(h5, amount)
    const middlePart = document.createElement('p')
    middlePart.classList.add('mb-1')
    middlePart.innerText= 'Transfer in (CREDIT)'
    a1.append(topPart)
    transList.append(a1)
    const lastPart = document.createElement('div')
    topPart.classList.add('d-flex', 'w-100', 'justify-content-between')

    const small1 = document.createElement('small')
    small1.innerText='date'
    const small2 = ''

    listGroupItem.append(topPart, middlePart, lastPart)
    
    const existingList = transList.innerHTML
    transList.innerHTML = ''
    transList.append(listGroupItem) 
    transList.innerHTML += existingList
}


function sendMoney(){
    const sendMoneyForm= document.getElementById('sendMoneyForm')
    const date = new Date()
    const transferTypeNode = document.getElementById('transferType').value
    const amountToTransferNode = document.getElementById('amount-to-transfer')
    const amountToTransfer = Number(amountToTransferNode.value)
    const benName = document.getElementById('benName').value
    const listGroupItem=document.createElement('a')
    listGroupItem.classList.add('list-group-item', 'list-group-item-action')
    balance -= amountToTransfer
    document.getElementById('account-balance').innerText = `$${balance}`;
    sendMoneyForm.reset()
    const transList = document.getElementById('transList')
    const a1= document.createElement('a')
    a1.classList.add('list-group-item', 'list-group-item-action')
    a1.href="#"
    const topPart = document.createElement('div')
    topPart.classList.add('d-flex', 'w-100', 'justify-content-between')

    const h5 = document.createElement('h5')
    h5.classList.add('mb-1')
    h5.innerText=`${transferTypeNode} to ${benName}`
    const amount = document.createElement('div')
    amount.classList.add('fs-5', 'text-danger')
    amount.innerText=`-$${amountToTransfer}`
    topPart.append(h5, amount)
    const middlePart = document.createElement('p')
    middlePart.classList.add('mb-1')
    middlePart.innerText= 'Transfer in (CREDIT)'
    a1.append(topPart)
    transList.append(a1)
    const lastPart = document.createElement('div')
    topPart.classList.add('d-flex', 'w-100', 'justify-content-between')

    const small1 = document.createElement('small')
    small1.innerText= date.localeDateString
    const small2 = ''

    listGroupItem.append(topPart, middlePart, lastPart)

    //keep recent trans on top (not working)
    const existingList = transList.innerHTML
    transList.innerHTML = ''
    transList.append(listGroupItem) 
    transList.innerHTML += existingList
}

//fun facts

