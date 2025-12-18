import "./Blog.css"
import BlogItem from "./BlogItem";
import Blog1Image from "../../assets/Images/post-1.jpg"
import Blog2Image from "../../assets/Images/post-2.jpg"
import Blog3Image from "../../assets/Images/post-3.jpg"

function Blog() {
    let Blogs = [
        {
            BlogImage: Blog1Image,
            BlogTitle: 'post title 1',
            BloghInfo: '(1) Proin eget tortor risus. Pellentesque in ipsum id orci porta dapibus. Praesent sapien massa, convallis a pellentesque nec, egestas non nisi.',
            BlogAuther: 'Nasar Ahmad Sadid',
            BlogTime: 10
        },
        {
            BlogImage: Blog2Image,
            BlogTitle: 'post title 2',
            BloghInfo: '(2) Proin eget tortor risus. Pellentesque in ipsum id orci porta dapibus. Praesent sapien massa, convallis a pellentesque nec, egestas non nisi.',
            BlogAuther: 'Kamran Shakib',
            BlogTime: 15
        },
        {
            BlogImage: Blog3Image,
            BlogTitle: 'post title 3',
            BloghInfo: '(3) Proin eget tortor risus. Pellentesque in ipsum id orci porta dapibus. Praesent sapien massa, convallis a pellentesque nec, egestas non nisi.',
            BlogAuther: 'Khaled Safee',
            BlogTime: 20
        },

    ]
    return (
        <section id="blog">
            <div className="container">
                <div className="section-info">
                    <h2 className="section-title">BLOG</h2>
                    <p className="section-desc">
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    </p>
                </div>
                <div className="row">
                    <BlogItem  {...Blogs[0]} />
                    <BlogItem  {...Blogs[1]} />
                    <BlogItem  {...Blogs[2]} />

                </div>
            </div>
        </section>
    )
}

export default Blog;