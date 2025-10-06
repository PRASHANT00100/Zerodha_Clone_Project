import React from 'react';

function Signup() {
    return ( 
        <div className='container p-5 mt-5 mb-5'>
            <div className='row text-center  '>
                <h2>Open a free demat & trading account online</h2>
                <p className='mt-3 '>Start investing brokerage free and join a community of 1.5+ crore investors and traders</p>
                <div className='row'>
                   <div className='col-1'></div>
                   <div className='col-5 mt-5'>
                     <img src='media\image\signup.png' style={{width:"95%"}}/>
                   </div>
                   <div className='col-6 mt-5 p-5'>
                    <h3>Signup now</h3>
                    <p>Or track your existing application</p>
                   <button className='btn btn-primary p-2 fs-5 mb-5' style={{width:'50%' , margin:'auto'}}>Signup now</button>
                   <p className='mt-2'>By proceeding, you agree to the Zerodha <a href='#'>terms</a> & <a href='#'>privacy policy</a></p>
                   </div>
                </div>
            </div>
        </div>
     );
}

export default Signup;