import { useState } from "react";

function Welcome() {
    let [started, setStarted]=useState(false);
    return (
        <>
        <section className='container text-center py-5'>
      <h1 className='display-4 fw-bold text-primary'>WelCome to Study Flow</h1>
      <p className='lead text-secondary mt-3'>Your  Smart Study Companion</p>
      <p className='text-muted'>
        Organize your  subjects, manage tasks, and track your study progress in one place.</p>
        <button className='btn btn-primary btn-lg mt-3' onClick={()=>setStarted(true)}>Get Started</button>
        {started &&(
            <p className="text-success mt-3 fw-bold">
                Welcome! Your Study Flow journey begins.
            </p>
        )}
        </section>
        </>
      );
}

export default Welcome;