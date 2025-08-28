export default function() {
      localStorage.removeItem("token");
      window.location.href="/login";
      return(
        <>
            <h2>Logging Out.....</h2>
        </>
      );
    }