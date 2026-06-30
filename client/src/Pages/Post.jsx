

const Post = ({ form }) => {

    return (
    <>
            <div className="card h-100">
                <div className="card-header">
                    {form.name}
                </div>
                <ul className="list-group list-group-flush">
                    <li className="list-group-item">{form.number}</li>
                    <li className="list-group-item">{form.date}</li>
                    <li className="list-group-item">{form.discription}</li>
                </ul>
            </div>
    </>
);

}



export default Post;