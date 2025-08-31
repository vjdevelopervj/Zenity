import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

import anime1 from '../../assets/images/hero/slider1.jpg';
import anime2 from '../../assets/images/hero/slider2.jpg';
import anime3 from '../../assets/images/hero/slider3.jpg';
import donghua1 from '../../assets/images/hero/slider4.jpeg';
import donghua2 from '../../assets/images/hero/slider5.jpeg';
import donghua3 from '../../assets/images/hero/slider6.jpeg';

function Hero() {
    // Data untuk slider
    const slides = [
        {
            id: 1,
            title: 'Solo Leveling',
            description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Atque error accusantium laborum alias eos ex vero corporis, ullam consequuntur consectetur in laudantium laboriosam sed hic facilis aperiam? Necessitatibus, illo tempora.',
            image: anime1,
            buttonColor: 'purple'
        },
        {
            id: 2,
            title: 'Kaiju No. 8',
            description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Atque error accusantium laborum alias eos ex vero corporis, ullam consequuntur consectetur in laudantium laboriosam sed hic facilis aperiam? Necessitatibus, illo tempora.',
            image: anime2,
            buttonColor: 'cyan'
        },
        {
            id: 3,
            title: 'Kimetsu No Yaiba',
            description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Atque error accusantium laborum alias eos ex vero corporis, ullam consequuntur consectetur in laudantium laboriosam sed hic facilis aperiam? Necessitatibus, illo tempora.',
            image: anime3,
            buttonColor: 'pink'
        },

        {
            id: 4,
            title: 'Battle Through The Heavens S5',
            description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Atque error accusantium laborum alias eos ex vero corporis, ullam consequuntur consectetur in laudantium laboriosam sed hic facilis aperiam? Necessitatibus, illo tempora.',
            image: donghua1,
            buttonColor: 'pink'
        },

        {
            id: 5,
            title: 'Renegade Immortal',
            description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Atque error accusantium laborum alias eos ex vero corporis, ullam consequuntur consectetur in laudantium laboriosam sed hic facilis aperiam? Necessitatibus, illo tempora.',
            image: donghua2,
            buttonColor: 'white'
        },

        {
            id: 6,
            title: 'Perfect World',
            description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Atque error accusantium laborum alias eos ex vero corporis, ullam consequuntur consectetur in laudantium laboriosam sed hic facilis aperiam? Necessitatibus, illo tempora.',
            image: donghua3,
            buttonColor: 'green'
        }
    ];

    const colorClasses = {
        purple: 'bg-purple-500 hover:bg-purple-300 text-white',
        cyan: 'bg-cyan-500 hover:bg-cyan-300 text-white',
        pink: 'bg-pink-500 hover:bg-pink-300 text-white',
        white: 'bg-white hover:bg-gray-300 text-black',
        green: 'bg-green-500 hover:bg-green-300 text-white',
    };

    const hoverText = {
        purple: 'hover:text-purple-300',
        cyan: 'hover:text-cyan-300',
        pink: 'hover:text-pink-300',
        white: 'hover:text-gray-300',
        green: 'hover:text-green-300'
    };


    return (
        <section className="bg-gray-800 w-full h-auto">
            <style jsx>{`
                .swiper-pagination-bullet {
                    width: 12px;
                    height: 12px;
                    background: rgba(255, 255, 255, 0.5);
                    opacity: 1;
                    transition: all 0.3s ease;
                }

                .swiper-pagination-bullet-active {
                    background: #fff;
                    width: 30px;
                    border-radius: 8px;
                }

                .swiper-button-next,
                .swiper-button-prev {
                    color: white;
                    background: rgba(0, 0, 0, 0.5);
                    width: 50px;
                    height: 50px;
                    border-radius: 50%;
                    transition: all 0.3s ease;
                    display: none;
                }

                .swiper-button-next:after,
                .swiper-button-prev:after {
                    font-size: 24px;
                    font-weight: bold;
                }

                .swiper-button-next:hover,
                .swiper-button-prev:hover {
                    background: rgba(0, 0, 0, 0.8);
                    transform: scale(1.1);
                }

                .swiper-button-prev {
                    left: 20px;
                }

                .swiper-button-next {
                    right: 20px;
                }

                @media (min-width: 768px) {
                    .swiper-button-next,
                    .swiper-button-prev {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                }
            `}</style>

            <div className="w-full h-96 relative">
                <Swiper
                    spaceBetween={30}
                    centeredSlides={true}
                    autoplay={{
                        delay: 5000,
                        disableOnInteraction: false,
                    }}
                    pagination={{
                        clickable: true,
                        dynamicBullets: true,
                    }}
                    navigation={true}
                    loop={true}
                    speed={800}
                    effect={'fade'}
                    fadeEffect={{
                        crossFade: true
                    }}
                    modules={[Autoplay, Pagination, Navigation, EffectFade]}
                    className="w-full h-full"
                >
                    {slides.map((slide) => (
                        <SwiperSlide key={slide.id}>
                            <div className='w-full h-full overflow-hidden relative'>
                                <div className='absolute z-[1] py-12 px-4 md:px-16 lg:px-56 w-full max-w-7xl mx-auto'>
                                    <h1 className='text-white font-bold text-3xl md:text-4xl lg:text-5xl'>{slide.title}</h1>
                                    <p className='text-gray-300 w-full md:w-2/3 lg:w-1/2 mt-5 mb-8'>{slide.description}</p>
                                    <div className='text-white flex items-center gap-5'>
                                        <button className={`py-2 px-6 md:px-10 rounded-lg ${colorClasses[slide.buttonColor]} hover:text-black transition-all ease-in-out duration-300 flex items-center justify-center gap-3`}>
                                            <i className='bx bx-movie-play'></i> Nonton
                                        </button>
                                        <button className={`py-2 px-3 md:px-5 rounded-lg ${hoverText[slide.buttonColor]} transition-all ease-in-out duration-300 flex items-center justify-center gap-3`}>
                                            <i className='bx bx-bookmark'></i> Whistlist
                                        </button>
                                    </div>
                                </div>
                                <div className='w-full h-full absolute bg-gradient-to-r from-black/80 to-transparent'></div>
                                <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
}

export default Hero;