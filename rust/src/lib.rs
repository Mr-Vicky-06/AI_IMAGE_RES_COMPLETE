use pyo3::prelude::*;
use image::{GenericImageView, imageops::FilterType};

#[pyfunction]
fn fast_resize(path: String, width: u32, height: u32) -> PyResult<Vec<u8>> {
    // Open the image from the given path
    let img = image::open(path).map_err(|e| PyErr::new::<pyo3::exceptions::PyIOError, _>(e.to_string()))?;
    
    // Resize the image using the Lanczos3 filter (high quality)
    let resized = img.resize_exact(width, height, FilterType::Lanczos3);
    
    // Return the raw RGBA8 bytes
    Ok(resized.to_rgba8().into_raw())
}

#[pymodule]
fn rust_image_ops(_py: Python, m: &PyModule) -> PyResult<()> {
    m.add_function(wrap_pyfunction!(fast_resize, m)?)?;
    Ok(())
}
