import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faStarHalfStroke, faArrowsSpin } from '@fortawesome/free-solid-svg-icons';
import soleS2 from '../assets/images/poster/solo-leveling-s2.jpeg';
import kaijuS1 from '../assets/images/poster/kaiju-no-8-s1.jpeg';
import knyS3SSV from '../assets/images/poster/kny-s3-ssv.jpeg';
import dandadans2 from '../assets/images/poster/dandadan-s2.jpeg';
import onepiece from '../assets/images/poster/onepiece.jpeg';
import btthS5 from '../assets/images/poster/btth-s5.jpeg';
import renegadeImmortal from '../assets/images/poster/renegade-immortal.jpeg';
import perfectWorld from '../assets/images/poster/perfect-world.jpeg';
import jadeDinastyS3 from '../assets/images/poster/jade-dinasty-s3.jpeg';
import soulLand from '../assets/images/poster/soul-land.jpeg';

function Anime() {
    // UPDATE TERBARU
    const updateTerbaru = [
        {
            id: 1,
            title: 'Keijin Gentoushou',
            image: 'https://i.pinimg.com/736x/63/00/4f/63004f5ab3e2765a93ede9007e6fca12.jpg',
            type: 'TV',
            episode: '15',
        },

        {
            id: 2,
            title: 'Sakamoto Days',
            image: 'https://i.pinimg.com/736x/b4/14/36/b41436c976680dd3ca436b768411b8fd.jpg',
            type: 'TV',
            episode: '14',
        },

        {
            id: 3,
            title: 'Grand Blue S2',
            image: 'https://i.pinimg.com/736x/2b/21/b4/2b21b48c344093ec1d3bb37c6d96f57a.jpg',
            type: 'TV',
            episode: '03',
        },

        {
            id: 4,
            title: 'To Be Hero X',
            image: 'https://i.pinimg.com/1200x/81/e5/df/81e5df8155c4572d1dae9317f8d50933.jpg',
            type: 'TV',
            episode: '16',
        },

        {
            id: 5,
            title: 'Kaiju No. 8 S2',
            image: 'https://i.pinimg.com/736x/91/d9/ac/91d9ac4e03a0df2dbe50e234665944e8.jpg',
            type: 'TV',
            episode: '01',
        },

        {
            id: 6,
            title: 'Takopii no Genzai',
            image: 'https://i.pinimg.com/736x/22/c6/77/22c6774fc371f2a5a3beccdec52de159.jpg',
            type: 'TV',
            episode: '04',
        },

        {
            id: 7,
            title: 'Tougen Anki',
            image: 'https://i.pinimg.com/736x/1f/77/33/1f7733016f5f570255bc8d771567cd47.jpg',
            type: 'TV',
            episode: '02',
        },

        {
            id: 8,
            title: 'Dandadan S2',
            image: 'https://i.pinimg.com/1200x/de/90/cb/de90cb3c5685a29074a0e71102e1c244.jpg',
            type: 'TV',
            episode: '15',
        },

        {
            id: 9,
            title: 'Dr.Stone Season 4: Science Future',
            image: 'https://i.pinimg.com/736x/e4/f0/8a/e4f08a01ed9783aa51480eca48900df1.jpg',
            type: 'TV',
            episode: '14',
        },

        {
            id: 10,
            title: 'Jigoku Sensei Nube Remake (2025)',
            image: 'https://i0.wp.com/anime.oploverz.ac/wp-content/uploads/2025/06/Jigoku-Sensei-Nube-Remake.jpg?resize=247,350',
            type: 'TV',
            episode: '04',
        },

        {
            id: 11,
            title: 'Tate no Yuusha no Nariagari S4',
            image: 'https://i.pinimg.com/736x/d5/50/c6/d550c66f0f078f944ee23b26f28a0b1a.jpg',
            type: 'TV',
            episode: '02',
        },

        {
            id: 12,
            title: 'One Piece',
            image: onepiece,
            type: 'TV',
            episode: '1136',
        },
    ];

    // ANIME POUPLER
    const popularAnime = [
        {
            id: 1,
            title: 'One Piece',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: onepiece,
            genres: 'Action, Adventure, Fantasy'
        },

        {
            id: 2,
            title: 'Solo Leveling S2',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: soleS2,
            genres: 'Action, Adventure, Fantasy'
        },

        {
            id: 3,
            title: 'Kaiju No. 8',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: kaijuS1,
            genres: 'Action, Adventure, Fantasy'
        },

        {
            id: 4,
            title: 'Kimetsu No Yaiba: Swordsmith Village Arc',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: knyS3SSV,
            genres: 'Action, Adventure, Fantasy'
        },

        {
            id: 5,
            title: 'Dandadan S2',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: dandadans2,
            genres: 'Action, Adventure, Fantasy'
        },

        {
            id: 6,
            title: 'Jujutsu Kaisen Season 2',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://i2.wp.com/anime.oploverz.ac/wp-content/uploads/2023/07/370029143_843943907099867_3619308386802142389_n.jpg?resize=247,350',
            genres: 'Action, Adventure, Fantasy'
        },

        {
            id: 7,
            title: 'Chainsaw Man',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://i1.wp.com/anime.oploverz.ac/wp-content/uploads/2022/09/Chainsaw-Man.jpg?resize=247,350',
            genres: 'Action, Adventure, Fantasy'
        },

        {
            id: 8,
            title: 'Shingeki no Kyojin: The Final Season',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://i2.wp.com/anime.oploverz.ac/wp-content/uploads/2023/03/Shingeki-no-Kyojin-Season-4-Final-Bagian-1-Subtitle-Indonesia.jpg?resize=247,350',
            genres: 'Action, Adventure, Fantasy'
        },

        {
            id: 9,
            title: 'Mushoku Tensei Season 2',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://i0.wp.com/anime.oploverz.ac/wp-content/uploads/2023/07/Mushoku-Tensei-S2.jpg?resize=247,350',
            genres: 'Action, Adventure, Fantasy'
        },

        {
            id: 10,
            title: 'Blue Lock S2: Blue Lock Vs, U-20 Japan',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://i0.wp.com/anime.oploverz.ac/wp-content/uploads/2024/09/Blue-Lock-S2-Blue-Lock-Vs.-U-20-Japan.jpg?resize=247,350',
            genres: 'Action, Adventure, Fantasy'
        },
    ];

    // DONGHUA POPULER
    const popularDonghua = [
        {
            id: 1,
            title: 'Battle Through The Heavens S5',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: btthS5,
            genres: 'Action, Adventure, Fantasy'
        },

        {
            id: 2,
            title: 'Renegades Immortal',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: renegadeImmortal,
            genres: 'Action, Adventure, Fantasy'
        },

        {
            id: 3,
            title: 'Perfect World',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: perfectWorld,
            genres: 'Action, Adventure, Fantasy'
        },

        {
            id: 4,
            title: 'Jade Dinasty',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: jadeDinastyS3,
            genres: 'Action, Adventure, Fantasy'
        },

        {
            id: 5,
            title: 'Soul Land 2: The Peerless Tang Sect',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://animexin.dev/wp-content/uploads/2023/06/soul-land-2-new-HD-768x1077.jpg',
            genres: 'Action, Adventure, Fantasy'
        },

        {
            id: 6,
            title: 'Tales of Herding Gods',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://animexin.dev/wp-content/uploads/2024/10/Tales-of-Herding-Gods-1-768x1076.jpg',
            genres: 'Action, Adventure, Fantasy'
        },

        {
            id: 7,
            title: 'Shrounding the Heavens',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://animexin.dev/wp-content/uploads/2023/05/shrouding-the-heavens-new-768x1077.jpg',
            genres: 'Action, Adventure, Fantasy'
        },

        {
            id: 8,
            title: 'Throne of Seal',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://animexin.dev/wp-content/uploads/2022/04/throne-of-seal-new-2025-768x1077.jpg',
            genres: 'Action, Adventure, Fantasy'
        },

        {
            id: 9,
            title: 'Tales of Demons and Gods Season 9',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://animexin.dev/wp-content/uploads/2025/07/Tales-of-Demons-and-Gods-Season-9.jpg',
            genres: 'Action, Adventure, Fantasy'
        },

        {
            id: 10,
            title: 'Shallowed Star Season 4',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://animexin.dev/wp-content/uploads/2024/08/swallowed-star-s4-768x1365.webp',
            genres: 'Action, Adventure, Fantasy'
        },
    ];

    return (
        <section className="text-white grid grid-cols-4 px-40 py-20 gap-5">
            {/* UPDATE TERBARU */}
            <div className="rounded-xl col-span-2">
                <div id='title' className='flex items-center px-5 py-2 mb-2 w-auto bg-gradient-to-br from-purple-950 to-fuchsia-950 rounded-t-xl gap-3 text-2xl font-bold'>
                    <FontAwesomeIcon icon={faArrowsSpin} className='text-purple-300' />
                    <h1>Update Terbaru</h1>
                </div>
                <div className='bg-[#252525] rounded-b-xl grid grid-cols-4 gap-5'>
                    {/* Anime */}
                    {updateTerbaru.map((terbaru) => (
                        <a href="" key={terbaru.id} className='relative w-fit rounded-lg overflow-hidden'>
                            {/* Cover */}
                            <img src={terbaru.image} alt="" className='w-full h-full hover:scale-110 transition-all ease-in-out duration-300' />
                            {/* Text */}
                            <div className='bg-fuchsia-900/80 absolute bottom-0 w-full p-2'>
                                <h3 className='mb-2'>{terbaru.title}</h3>
                                <p className='text-sm flex justify-between'>
                                    <span className='text-emerald-300'>{terbaru.type}</span>
                                    <span className='text-blue-300'>Episode <span>{terbaru.episode}</span></span>
                                </p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>

            {/* ANIME POPULER */}
            <div>
                <div id="title" className='bg-gradient-to-br from-purple-950 to-fuchsia-950 px-5 py-2 mb-2 rounded-t-xl flex items-center text-2xl font-bold gap-3'>
                    <i class='bx  bx-star text-purple-300'  ></i>
                    <h1>Anime Populer</h1>
                </div>
                <div className='bg-[#252525] rounded-b-xl'>
                    {popularAnime.map((anime) => (
                        <a href='#' key={anime.id} className='flex items-center gap-3 px-5 py-2 hover:bg-fuchsia-900/50 transition-all ease-in-out duration-300'>
                            <img src={anime.image} alt={anime.title} className='h-20' />
                            <div>
                                <h1 className='font-bold'>{anime.title}</h1>
                                <p className='text-sm text-gray-300'>Genre: {anime.genres}</p>
                                <p className='text-sm text-yellow-300'><FontAwesomeIcon icon={anime.star1} /> <FontAwesomeIcon icon={anime.star2} /> <span className='text-gray-300'>{anime.rating}</span></p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
            
            {/* DONGHUA POPULER */}
            <div className="rounded-xl">
                <div id="id" className='px-5 py-2 mb-2 rounded-t-xl bg-gradient-to-br from-purple-950 to-fuchsia-950 flex items-center text-2xl font-bold gap-3'>
                    <i class='bx  bx-star text-purple-300'  ></i>
                    <h1>Donghua Populer</h1>
                </div>
                <div className='bg-[#252525] rounded-b-xl'>
                    {popularDonghua.map((donghua) => (
                        <a href='#' key={donghua.id} className='flex items-center gap-3 px-5 py-2 hover:bg-fuchsia-900/50 transition-all ease-in-out duration-300'>
                            <img src={donghua.image} alt={donghua.title} className='h-20' />
                            <div>
                                <h1 className='font-bold'>{donghua.title}</h1>
                                <p className='text-sm text-gray-300'>Genre: {donghua.genres}</p>
                                <p className='text-sm text-yellow-300'><FontAwesomeIcon icon={donghua.star1} /> <FontAwesomeIcon icon={donghua.star2} /> <span className='text-gray-300'>{donghua.rating}</span></p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Anime;