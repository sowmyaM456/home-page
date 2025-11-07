export const Carousel = () => {
  return (
    <>
      <div id="carouselExample" className="carousel slide">
        <div className="carousel-inner">

          <div className="Carousel-item active">
            <img src="https://images.pexels.com/photos/440731/pexels-photo-440731.jpeg" className="d-block w-100" alt="..." />
          </div>
          <div className="Carousel-item">
            <img src="https://images.pexels.com/photos/1166209/pexels-photo-1166209.jpeg" className="d-block w-100" alt="..." />
          </div>
          <div className="Carousel-item">
            <img src="https://images.pexels.com/photos/1743165/pexels-photo-1743165.jpeg" className="d-block w-100" alt="..." />
          </div>
        </div>
        <button className="Carousel-control-prev" type="button" data-bs-target="#CarouselExample" data-bs-slide="prev">
          <span className="Carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="Carousel-control-next" type="button" data-bs-target="#CarousellExample" data-bs-slide="next">
          <span className="Carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </>
  )
}



