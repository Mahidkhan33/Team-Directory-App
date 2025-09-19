export interface UserInfo {
    id:number;
    name:string;
    email:string;
    role:string;
    avatar:string;
    isFavourite:boolean;
}

export const User:UserInfo[] =[
    {
        id:1,
        name:"Ali Hussain",
        email:"alih@gmail.com",
        role:"Backend Developer",
        avatar:"https://i.pravatar.cc/150?img=68",
        isFavourite:false
    },
    {
        id:2,
        name:"Tom Harty",
        email:"Tomht@gmail.com.com",
        role:"Tester",
        avatar:"https://i.pravatar.cc/150?img=59",
        isFavourite:false
    },
    {
        id:3,
        name:"Aleena Khan",
        email:"aleenak@gmail.com",
        role:"Designer",
        avatar:"https://i.pravatar.cc/150?img=47",
        isFavourite:false
    },
    {
        id:4,
        name:"Olaf Schmolaf",
        email:"olafsch@gmail.com",
        role:"Project Manager",
        avatar:"https://i.pravatar.cc/100?img=50",
        isFavourite:false
    },
]