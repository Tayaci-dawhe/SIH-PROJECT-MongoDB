const UserCount = [];
window.onload = UpdateUsers();
const output = document.getElementById("output");
// location track section
function getUserId() {
  let userId = localStorage.getItem('userId');
  if (!userId) {
    userId = 'user-' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('userId', userId);
  }
  return userId;
}

console.log('User ID:', getUserId());

window.onload = () => {
    setInterval(() => {
  if ('geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        document.getElementById("output").innerHTML = "";
        document.getElementById("output").innerHTML =  "Your user id = "+ getUserId() + "<br>" + "Your Latitude: " + latitude + " Longitude: " + longitude;
        //console.log('Latitude:', latitude);
        //console.log('Longitude:', longitude);

        // Send to server
        fetch('/location', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ latitude, longitude }),
        })
          .then((res) => res.json())
          .then((data) => {
            console.log(data.message);
          })
          .catch((err) => {
            console.error('Error sending location:', err);
          });
      },
      (error) => {
        console.error('Error getting location:', error.message);
      }
    );
  } else {
    console.log('Geolocation not supported by this browser.');
  }
},2000)
};

function getUserId() {
  let userId = localStorage.getItem('userId');
  if (!userId) {
    userId = 'user-' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('userId', userId);
  }
  return userId;
}

//console.log('User ID:', getUserId());
function UpdateUsers(){
  let count_var = UserCount.length;
  UserCount[count_var] = getUserId(); 
  console.log(UserCount)
}



//asmdwnd
fetch('/api/user-count')
    .then(res => res.json())
    .then(data => {
      console.log('Total users:', data.totalUsers);
      document.getElementById("live").innerHTML = data.totalUsers;
      });








/*
async function getAllData() {
  const res = await fetch("/data");
  const result = await res.json();
  output.textContent = JSON.stringify(result, null, 2);
}

async function getLastData() {
  const res = await fetch("/last");
  const result = await res.json();
  output.textContent = JSON.stringify(result, null, 2);
}

async function deleteAllData() {
  const res = await fetch("/data", { method: "DELETE" });
  const result = await res.json();
  output.textContent = JSON.stringify(result, null, 2);
}*/
