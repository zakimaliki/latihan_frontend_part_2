import './Hello.Module.css';

const Hello = ({ name = "", email = "", children = "" }) => {
    return (
        <div className='Hello'>
            <div>Hello , {name} and my email is {email}</div>
            {children}
        </div>
    )
}

export default Hello