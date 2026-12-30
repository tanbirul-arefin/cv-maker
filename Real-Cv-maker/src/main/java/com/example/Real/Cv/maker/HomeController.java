package com.example.Real.Cv.maker;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {

	@GetMapping({ "/", "/builder" })
	public String home() {
		return "index";
	}
}
