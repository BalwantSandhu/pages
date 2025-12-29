import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgForOf, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault } from "@angular/common";
import { NgClass } from "@angular/common";
import { ClassDirective } from "./class.directive";
import { TimesDirective } from "./times.directive";
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgForOf, NgClass, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault, ClassDirective, TimesDirective],
  standalone:true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  currentPage = 0;
  images = [
    {
      title: 'Hobart 2012: The Night the Chase Master Was Crowned',
      url: 'https://p.imgci.com/db/PICTURES/CMS/143000/143067.jpg'
    },
    {
      title:'Adelaide 2014, Where Virat Kohli’s Captaincy Began with Twin Tons That Redefined Indian Test Cricket',
      url: 'https://img1.hscicdn.com/image/upload/f_auto,t_ds_w_1200,q_60/lsci/db/PICTURES/CMS/200500/200537.jpg'
    },
    {
      title:'Bat Over Banter: Kohli’s Perth Masterclass After the Cummins Challenge',
      url: 'https://img1.hscicdn.com/image/upload/f_auto,t_ds_w_1200,q_60/lsci/db/PICTURES/CMS/283400/283462.jpg'
    },
    {
      title:'Edgbaston 2018: The Innings That Erased 2014 for Virat Kohli',
      url: 'https://media.crictracker.com/media/attachments/1747040491217_Virat-Kohli-in-Edgbaston.jpeg'
    },
    {
      title:'India to World Cup Final as Kohli Surpasses Tendulkar with 50th ODI Ton',
      url: 'https://static.independent.co.uk/2023/11/15/17/15-bcd2ce2ebf3247c6947c8d69f1f0ee17.jpg?quality=75&width=1000&crop=3%3A2%2Csmart&auto=webp'
    },
    {
      title: 'The Chase Master Strikes Again: Kohli Seals India’s Win Over Pakistan',
      url: 'https://www.royalchallengers.com/PRRCB01/public/styles/1061x767_landscape/public/2022-10/India%20v%20Pakistan%20-%20ICC%20Men%27s%20T20%20World%20Cup.jpg?itok=_cRUQcQv'
    },
    {
      title: 'Bangalore 2013: Rohit Sharma Writes History with First ODI Double Century',
      url: 'https://scontent.fyqm1-1.fna.fbcdn.net/v/t39.30808-6/466394931_9438606612825017_4727319052250239136_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=127cfc&_nc_ohc=yaalFhENbzcQ7kNvwGF77UI&_nc_oc=AdnI9fDNMEsH29rZZfFayj0F6wMFJ2nHQeAAYbfbOt9tWkQyK_RBV5YV0zTR6PSQ077rwn8UIv-w7qPzsjpqsDQt&_nc_zt=23&_nc_ht=scontent.fyqm1-1.fna&_nc_gid=UhL7wAn4NPWCe0i6bzGvRQ&oh=00_AfnLcv_e2B-eFIFO5stRmj5llu3WITn_KdBbZi2H6n8LOg&oe=6958BDF1'
    },
    {
      title: 'Rohit Sharma’s Kolkata Masterclass: 264 Runs and New ODI Benchmark',
      url: 'https://images.mykhel.com/webp/img/2014/11/14-1415947254-rohit-double-records-1-600.jpg'
    },
    {
      title: 'Mohali 2017: Rohit Sharma Joins Cricketing Immortals with Third ODI Double Century',
      url: 'https://i.ndtvimg.com/i/2017-12/rohit-sharma-afp_806x605_71513180063.jpg'
    },
    {
      title: 'Hyderabad Hero Gill: India’s Youngest ODI Double-Centurion with 200 Off 145 Balls',
      url: 'https://c.ndtvimg.com/2023-01/42pf5ni_shubman-gill-afp_625x300_18_January_23.jpeg?im=FitAndFill,algorithm=dnn,width=1200,height=675'
    }
  ]

  checkWindowIndex(index:number) {
   return Math.abs(this.currentPage-index) < 5;
  }

}
