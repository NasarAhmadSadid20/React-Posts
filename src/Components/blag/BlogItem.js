function BlogItem({ BlogImage, BlogTitle, BloghInfo, BlogAuther, BlogTime }) {
    return (
        <div class="col-4">
            <div class="blog-box">
                <div class="blog-img">
                    <img src={BlogImage} alt="posts" />
                </div>
                <div class="blog-content">
                    <h3 class="blog-title">{BlogTitle}</h3>
                    <p class="blog-desc">
                        {BloghInfo}
                    </p>
                </div>
                <div class="blog-footer">
                    <div class="post-author">
                        <p class="author">{BlogAuther}</p>
                    </div>
                    <div class="post-date">
                        <span class="bi bi-clock"></span> {BlogTime}
                    </div>
                </div>
            </div>
        </div>
    )
}
export default BlogItem