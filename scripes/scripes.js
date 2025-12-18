

let images = ["https://th.bing.com/th/id/R.f2181332b0da31176ff3b7cd12c1a0a5?rik=4YkRQRW6OUbJjA&riu=http%3a%2f%2fwallpapercave.com%2fwp%2fm2EHZy0.jpg&ehk=G08i1W8Y2tbNbJKGIHeHgF5%2bUN%2b9P8wnn7VRMX9NDpU%3d&risl=&pid=ImgRaw&r=0","https://wallpapercave.com/wp/wp4291900.jpg",
    "https://i.pinimg.com/736x/fb/49/4a/fb494ac81f3f8a028f2e65ccebff303b.jpg","https://th.bing.com/th/id/R.35c047d61ba81d58d212fcd022c8b3dd?rik=fUQmvr4a5WApsQ&pid=ImgRaw&r=0",
    "https://th.bing.com/th/id/OIP.agviy_2KYfFb4VwI6v-qpwHaLH?w=204&h=306&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
    "https://i.pinimg.com/originals/28/be/89/28be897408e5e93e197d2dbe3aa02421.jpg","https://wallpaperaccess.com/full/2443856.jpg","https://wallpapercave.com/wp/wp4291866.jpg","https://th.bing.com/th/id/OIP.j_M1g31mrVd9kkxE6OfhiwHaNq?w=184&h=339&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1"]

let index = 0;

let img=document.getElementById("coco");

coco.src = images[index];

setInterval(function(){
index =(index+1)% images.length;
coco.src=images[index];
},2000);
