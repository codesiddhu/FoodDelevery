import { LayoutDashboard } from 'lucide-react';
import { Coffee } from 'lucide-react';
import { Soup } from 'lucide-react';
import { Pizza } from 'lucide-react';
import { Popsicle } from 'lucide-react';
import { Cake } from 'lucide-react';

export const Categories = [
    {
        id:1,
        name : "All",
        image :<LayoutDashboard className=' w-[80px] h-[60px]  text-green-400'/>
    },
    {
        id:2,
        name : "breakfast",  
        image :<Coffee className=' w-[80px] h-[60px] text-green-400'/>
    },
    {
        id:3,
        name : "soups",
        image :<Soup className=' w-[80px] h-[60px]  text-green-400'/>
    },
    {
        id:4,
        name : "pasta",
        image :<LayoutDashboard className=' w-[80px] h-[60px]  text-green-400'/>
    },
    {
        id:5,
        name : "pizza",
        image :<Pizza className=' w-[80px] h-[60px] text-green-400'/>
    },
    {
        id:6,
        name : "main_course",
        image :<Popsicle className=' w-[80px] h-[60px]  text-green-400'/>
    },
    {
        id:7,
        name : "burger",
        image :<Cake className=' w-[80px] h-[60px]  text-green-400'/>
    },

]

export default Categories;