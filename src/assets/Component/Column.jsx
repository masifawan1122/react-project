import React from 'react'
import ReactApexChart from "react-apexcharts"

const Column = () => {
        const [state, setState] = React.useState({
          
            series: [
              {
                
                group: 'budget',
                color: '#80c7fd',
                data: [44000, 55000, 41000, 67000, 22000, 43000],
              },
              {
                
                group: 'actual',
                color: '#008FFB',
                data: [48000, 50000, 40000, 65000, 25000, 40000],
              },
              {
                
                group: 'budget',
                color: '#80f1cb',
                data: [13000, 36000, 20000, 8000, 13000, 27000],
              },
              {
               
                group: 'actual',
                color: '#00E396',
                data: [20000, 40000, 25000, 10000, 12000, 28000],
              },
            ],
            options: {
              chart: {
                type: 'bar',
                height: 350,
                stacked: true,
              },
              stroke: {
                width: 1,
                colors: ['#fff']
              },
              dataLabels: {
                formatter: (val) => {
                  return val / 1000 + 'K'
                }
              },
              plotOptions: {
                bar: {
                  horizontal: false
                }
              },
              xaxis: {
                categories: [
                  ' ads',
                  'Sales',
                  ' ads',
                  'ss',
                  'Meetings',
                  'relations'
                ]
              },
              fill: {
                opacity: 1
              },
              yaxis: {
                labels: {
                  formatter: (val) => {
                    return val / 1000 + 'K'
                  }
                }
              },
              legend: {
                position: 'bottom',
                clusterGroupedSeriesOrientation: "vertical"
              }
            },
          
          
        });

        

        return (
          <div>
            <div id="chart">
                <ReactApexChart options={state.options} series={state.series} type="bar" height={350} />
              </div>
            <div id="html-dist"></div>
          </div>
        );
      }

      const domContainer = document.querySelector('#app');

export default Column