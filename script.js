let x = document.getElementById("input").value;

function testing(){
    function print(){
        document.getElementById("output").innerHTML = x;
    }

    try{
        print();
    }

    catch{
        alert("Error: Please try again later");
    }
}