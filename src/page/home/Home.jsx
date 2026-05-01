import img1 from '../../assets/images/05.JPG'
import img2 from '../../assets/images/06.JPG'

import { Link, NavLink } from 'react-router-dom'
import bg from '../../assets/images/kurseong.png';

export const Home = () => {
    return (
        <div className="home container">
            <div className="hero">
                <div className="hero-bg">
                    <img src={bg} alt="" />
                </div>
                <div className="hero-contents">
                    <div className="hero-left">
                        <div className="hero-title"><span>Project</span>Chinhari</div>
                        <div className="middle-section">
                            {/* <img src={img1} alt="" className='middle-image' /> */}
                            <h1>Preserving history, culture and the spirit of <span>Gorkha</span> bravery.</h1>
                            <p></p>
                            <p>This website is a digital archive dedicated to preserving the history, culture and legacy of  the Gorkhas. It brings together stories, articles and historical records to create a structured and accessible resource for anyone interested in understanding the Gorkha identity</p>
                            <Link to={'#'}>
                                <div className="btn-primary">
                                    Explore Articles
                                </div>
                            </Link>
                        </div>
                        <div className="bottom-section">
                            <div className="section-title SMN_effect-31">
                                <span>Latest Articles</span>
                                <Link href="#" data-hover="View All"><span>View All</span></Link>
                            </div>

                            <div className="card-group">
                                <Link>
                                    <div className="article-card">
                                        <div className="article-type">Warriors</div>
                                        <div className="card-title">The oath of the kukri blade</div>
                                        <div className="eyebrow-line"></div>
                                        <p>The legend of Gorkha soldiers and the blade that defined a people's honor across two world wars</p>
                                    </div>
                                </Link>
                                <Link>
                                    <div className="article-card">
                                        <div className="article-type">Culture</div>
                                        <div className="card-title">Festivals of the Gorkha hills</div>
                                        <div className="eyebrow-line"></div>
                                        <p>Dashain, Tihar, and the sacred rites that have bound Gorkha communities for centuries.</p>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="hero-middle SMN_effect-31">
                        <NavLink to={'/'} data-hover='Home'><span>Home</span></NavLink>
                        <Link to={'#'} data-hover='View Articles'><span>View Articles</span></Link>
                        <Link to={'#'} data-hover='Check Gallery'><span>Check Gallery</span></Link>
                        <Link to={'#'} data-hover='About Us'><span>About Us</span></Link>
                        {/* <Link to={'#'} data-hover='Articles'><span>Articles</span></Link> */}
                    </div>
                    <div className="hero-right">
                        <img src={img1} alt="" />

                        <p>Nepali Lady/Darjeeling</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
